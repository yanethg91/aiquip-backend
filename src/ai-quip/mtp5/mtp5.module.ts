import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp5Aggregate } from './entities/mtp5.entity';
import { Mtp5Service } from './mtp5.service';
import { Mtp5Resolver } from './mtp5.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp5Aggregate])],
  providers: [Mtp5Service, Mtp5Resolver],
  exports: [Mtp5Service],
})
export class Mtp5Module {}
