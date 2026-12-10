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
    if (!fileUrl) return;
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
    if (
      updateProductDto.pdfUrl &&
      existing.pdfUrl &&
      updateProductDto.pdfUrl !== existing.pdfUrl
    ) {
      this.deleteOldFile(existing.pdfUrl);
    }
    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    const existing = await this.findOne(id);
    this.deleteOldFile(existing.pdfUrl);
    return this.prisma.product.delete({
      where: { id },
    });
  }
}