import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
  PutBucketPolicyCommand,
} from '@aws-sdk/client-s3';
import { extname } from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService implements OnModuleInit {
  private readonly logger = new Logger(StorageService.name);
  private readonly s3Client: S3Client;
  private readonly bucketName = process.env.S3_BUCKET_NAME || 'products';
  private readonly publicUrl = process.env.S3_PUBLIC_URL || 'http://192.168.1.10:9000/products';

  constructor() {
    this.s3Client = new S3Client({
      region: process.env.S3_REGION || 'us-east-1',
      ...(process.env.S3_ENDPOINT
        ? {
            endpoint: process.env.S3_ENDPOINT,
            forcePathStyle: true, // จำเป็นสำหรับ MinIO และ Supabase
          }
        : {}),
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || 'minioadmin',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || 'minioadmin123456',
      },
    });
  }

  // ทำงานอัตโนมัติตอน NestJS เริ่มรัน: เช็กว่ามี Bucket หรือยัง ถ้าไม่มีให้สร้างและเปิด Public Read
  async onModuleInit() {
    try {
      await this.s3Client.send(new HeadBucketCommand({ Bucket: this.bucketName }));
      this.logger.log(`Bucket "${this.bucketName}" is ready.`);
    } catch (headErr: any) {
      // กรณีเชื่อมต่อ MinIO ไม่ได้เลย (เช่น รัน Local บน Windows โดยไม่เปิด MinIO)
      if (headErr?.code === 'ENOTFOUND' || headErr?.code === 'ECONNREFUSED') {
        this.logger.warn(
          `MinIO/S3 is unreachable (${headErr.code}). Skipping bucket check — API will run without file upload.`,
        );
        return;
      }

      // กรณีเชื่อมต่อ MinIO ได้ แต่ยังไม่มี Bucket ให้สร้างใหม่ตามปกติ (ทำงานบน Server)
      try {
        this.logger.log(`Creating bucket "${this.bucketName}"...`);
        await this.s3Client.send(new CreateBucketCommand({ Bucket: this.bucketName }));

        const publicPolicy = {
          Version: '2012-10-17',
          Statement: [
            {
              Effect: 'Allow',
              Principal: { AWS: ['*'] },
              Action: ['s3:GetObject'],
              Resource: [`arn:aws:s3:::${this.bucketName}/*`],
            },
          ],
        };

        await this.s3Client.send(
          new PutBucketPolicyCommand({
            Bucket: this.bucketName,
            Policy: JSON.stringify(publicPolicy),
          }),
        );
        this.logger.log(`Bucket "${this.bucketName}" created with public read policy.`);
      } catch (createErr: any) {
        this.logger.warn(`Failed to initialize S3 bucket: ${createErr.message}`);
      }
    }
  }

  /**
   * อัปโหลดไฟล์ขึ้น MinIO และคืนค่า Full URL ของ Object
   * @param file ไฟล์จาก Multer (memoryStorage)
   * @param folder โฟลเดอร์ย่อยใน Bucket เช่น 'covers', 'gallery', 'docs', 'videos'
   */
  async uploadFile(file: Express.Multer.File, folder = 'general'): Promise<string> {
    const uniqueName = `${folder}/${randomUUID()}${extname(file.originalname)}`;

    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.bucketName,
        Key: uniqueName, // ชื่อ Object ใน Bucket
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );

    return `${this.publicUrl}/${uniqueName}`;
  }

  /**
   * ลบ Object ออกจาก MinIO โดยรับค่าจาก URL ที่เก็บใน Database
   */
  async deleteFileByUrl(fileUrl?: string | null): Promise<void> {
    if (!fileUrl) return;

    // ตัดส่วน Public URL ด้านหน้าออกให้เหลือเฉพาะ Object Key (เช่น covers/uuid.jpg)
    const prefix = `${this.publicUrl}/`;
    if (!fileUrl.startsWith(prefix)) return; // ข้ามไฟล์เก่าที่เคยเก็บใน /uploads

    const key = fileUrl.replace(prefix, '');

    try {
      await this.s3Client.send(
        new DeleteObjectCommand({
          Bucket: this.bucketName,
          Key: key,
        }),
      );
    } catch (err) {
      this.logger.warn(`Failed to delete object ${key}: ${err}`);
    }
  }
}