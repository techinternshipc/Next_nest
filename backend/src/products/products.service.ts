import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma.service';
import { join, basename } from 'path';
import { existsSync, unlinkSync } from 'fs';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  private deleteOldFile(fileUrl?: string | null) {
    if (!fileUrl || fileUrl.startsWith('http')) return;
    const fileName = basename(fileUrl);
    const filePath = join(process.cwd(), 'uploads', fileName);

    if (existsSync(filePath)) {
      try {
        unlinkSync(filePath);
        console.log('ลบไฟล์สำเร็จ:', filePath);
      } catch (err) {
        console.error('Failed to delete old file:', err);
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
      this.deleteOldFile(existing.imageUrl);
    }

    // 2. ลบรูปย่อยในแกลเลอรีที่ถูกลบออกตอนแก้ไข
    if (Array.isArray(updateProductDto.images) && Array.isArray(existing.images)) {
      const oldImages = existing.images as string[];
      const newImages = updateProductDto.images;
      const removedImages = oldImages.filter((img) => !newImages.includes(img));
      removedImages.forEach((img) => this.deleteOldFile(img));
    }

    // 3. ลบ PDF เก่า (ถ้าเปลี่ยนใหม่)
    if (
      updateProductDto.pdfUrl &&
      existing.pdfUrl &&
      updateProductDto.pdfUrl !== existing.pdfUrl
    ) {
      this.deleteOldFile(existing.pdfUrl);
    }

    // 4. ลบวิดีโอเก่า (ถ้าเปลี่ยนใหม่)
    if (
      updateProductDto.videoUrl &&
      existing.videoUrl &&
      updateProductDto.videoUrl !== existing.videoUrl
    ) {
      this.deleteOldFile(existing.videoUrl);
    }

    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    const existing = await this.findOne(id);

    this.deleteOldFile(existing.imageUrl);
    if (Array.isArray(existing.images)) {
      (existing.images as string[]).forEach((img) => this.deleteOldFile(img));
    }
    this.deleteOldFile(existing.pdfUrl);
    this.deleteOldFile(existing.videoUrl);

    return this.prisma.product.delete({
      where: { id },
    });
  }
}