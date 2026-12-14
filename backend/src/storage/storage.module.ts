import { Global, Module } from '@nestjs/common';
import { StorageService } from './storage.service';

@Global() // ทำให้เรียกใช้ StorageService ได้ทุก Module โดยไม่ต้อง Import ซ้ำ
@Module({
  providers: [StorageService],
  exports: [StorageService],
})
export class StorageModule {}