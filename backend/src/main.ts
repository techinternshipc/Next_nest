import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { instrument: ObserveInstrument , });

  // เปิดใช้งาน CORS ให้ Frontend (Port 3000) เรียกใช้งานได้
  app.enableCors({
    origin: [
    'http://localhost:3000',
    'http://192.168.1.10:8081', // เพิ่มพอร์ต 8081 ที่พี่คุม Server ให้มา
  ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // เปิดใช้งาน ValidationPipe สำหรับตรวจสอบข้อมูล DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // ตั้งค่า Prefix ให้ API ทั้งหมดขึ้นต้นด้วย /api (เช่น http://localhost:3001/api)
  app.setGlobalPrefix('api');

  await app.listen(3001);
}
bootstrap();