import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, IsArray } from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'ชื่อสินค้าต้องเป็นข้อความ' })
  @IsNotEmpty({ message: 'กรุณาระบุชื่อสินค้า' })
  name: string;

  @IsNumber({}, { message: 'ราคาต้องเป็นตัวเลขเท่านั้น' })
  @Min(0, { message: 'ราคาต้องไม่ติดลบ' })
  price: number;

  @IsString({ message: 'รายละเอียดต้องเป็นข้อความ' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'URL รูปภาพต้องเป็นข้อความ' })
  @IsOptional()
  imageUrl?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @IsString()
  pdfUrl?: string;

  @IsOptional()
  @IsString()
  videoUrl?: string;
}