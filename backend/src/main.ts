import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });

  // เปิดใช้งาน CORS ให้ Frontend เรียกใช้งานได้
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://192.168.1.10:8081',
      'http://192.168.1.10:40000',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // เปิดใช้งาน ValidationPipe สำหรับตรวจสอบข้อมูล DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // ตั้งค่า Prefix ให้ API ทั้งหมดขึ้นต้นด้วย /api (เช่น http://localhost:3001/api)
  app.setGlobalPrefix('api');

  // เปิดให้เข้าถึงไฟล์ในโฟลเดอร์ uploads ผ่าน URL /uploads/ชื่อไฟล์.pdf
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  await app.listen(process.env.PORT || 3001);
}
bootstrap();