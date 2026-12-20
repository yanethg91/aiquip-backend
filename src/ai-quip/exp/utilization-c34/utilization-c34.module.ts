import { Module } from '@nestjs/common';
import { UtilizationC34Service } from './utilization-c34.service';
import { UtilizationC34Resolver } from './utilization-c34.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UtilizationC34 } from './entities/utilization-c34.entity';
import { UtilizationC34Profile } from './mapper/utilization-c34-profile';

@Module({
  imports: [TypeOrmModule.forFeature([UtilizationC34])],
  providers: [
    UtilizationC34Resolver,
    UtilizationC34Service,
    UtilizationC34Profile,
  ],
  exports: [UtilizationC34Service],
})
export class UtilizationC34Module {}
