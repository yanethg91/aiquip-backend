import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UtilizationC34 } from './utilization-c34.entity';
import { UtilizationC34Service } from './utilization-c34.service';
import { UtilizationC34Resolver } from './utilization-c34.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([UtilizationC34])],
  providers: [UtilizationC34Service, UtilizationC34Resolver],
  exports: [UtilizationC34Service],
})
export class UtilizationC34Module {}
