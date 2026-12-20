import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoredFile } from './storage.entity';
import { StorageService } from './storage.service';
import { StorageResolver } from './storage.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([StoredFile])],
  providers: [StorageService, StorageResolver],
  exports: [StorageService],
})
export class StorageModule {}
