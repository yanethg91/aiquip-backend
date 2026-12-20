import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp5 } from './mtp5.entity';
import { Mtp5Service } from './mtp5.service';
import { Mtp5Resolver } from './mtp5.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp5])],
  providers: [Mtp5Service, Mtp5Resolver],
  exports: [Mtp5Service],
})
export class Mtp5Module {}
