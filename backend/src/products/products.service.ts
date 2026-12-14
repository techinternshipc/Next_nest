import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma.service';
import { StorageService } from '../storage/storage.service';
import { join, basename } from 'path';
import { existsSync, unlinkSync } from 'fs';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private storageService: StorageService,
  ) {}

  private async deleteOldFile(fileUrl?: string | null) {
    if (!fileUrl) return;

    // 1. กรณีเป็นไฟล์ที่เก็บอยู่บน MinIO / S3 (ขึ้นต้นด้วย http)
    if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) {
      await this.storageService.deleteFileByUrl(fileUrl);
      return;
    }

    // 2. กรณีเป็นไฟล์เก่าที่เคยเก็บในโฟลเดอร์ ./uploads บน Disk (Backward Compatible)
    const fileName = basename(fileUrl);
    const filePath = join(process.cwd(), 'uploads', fileName);

    if (existsSync(filePath)) {
      try {
        unlinkSync(filePath);
        console.log('ลบไฟล์เก่าจาก Disk สำเร็จ:', filePath);
      } catch (err) {
        console.error('Failed to delete old file from disk:', err);
      }
    }
  }

  create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: createProductDto,
    });
  }

  findAll() {
    return this.prisma.product.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`ไม่พบสินค้า ID: ${id}`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const existing = await this.findOne(id);

    // 1. ลบรูปหน้าปกเก่า (ถ้ามีการเปลี่ยนใหม่)
    if (
      updateProductDto.imageUrl &&
      existing.imageUrl &&
      updateProductDto.imageUrl !== existing.imageUrl
    ) {
      await this.deleteOldFile(existing.imageUrl);
    }

    // 2. ลบรูปย่อยในแกลเลอรีที่ถูกลบออกตอนแก้ไข
    if (Array.isArray(updateProductDto.images) && Array.isArray(existing.images)) {
      const oldImages = existing.images as string[];
      const newImages = updateProductDto.images;
      const removedImages = oldImages.filter((img) => !newImages.includes(img));
      await Promise.all(removedImages.map((img) => this.deleteOldFile(img)));
    }

    // 3. ลบ PDF เก่า (ถ้าเปลี่ยนใหม่)
    if (
      updateProductDto.pdfUrl &&
      existing.pdfUrl &&
      updateProductDto.pdfUrl !== existing.pdfUrl
    ) {
      await this.deleteOldFile(existing.pdfUrl);
    }

    // 4. ลบวิดีโอเก่า (ถ้าเปลี่ยนใหม่)
    if (
      updateProductDto.videoUrl &&
      existing.videoUrl &&
      updateProductDto.videoUrl !== existing.videoUrl
    ) {
      await this.deleteOldFile(existing.videoUrl);
    }

    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    const existing = await this.findOne(id);

    await this.deleteOldFile(existing.imageUrl);
    if (Array.isArray(existing.images)) {
      await Promise.all(
        (existing.images as string[]).map((img) => this.deleteOldFile(img)),
      );
    }
    await this.deleteOldFile(existing.pdfUrl);
    await this.deleteOldFile(existing.videoUrl);

    return this.prisma.product.delete({
      where: { id },
    });
  }
}