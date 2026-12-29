import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KmRecord } from './km-record.entity';
import { KmRecordService } from './km-record.service';
import { KmRecordResolver } from './km-record.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([KmRecord])],
  providers: [KmRecordService, KmRecordResolver],
  exports: [KmRecordService],
})
export class KmRecordModule {}
