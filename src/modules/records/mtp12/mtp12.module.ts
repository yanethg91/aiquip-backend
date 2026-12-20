import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp12 } from './mtp12.entity';
import { Mtp12Service } from './mtp12.service';
import { Mtp12Resolver } from './mtp12.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp12])],
  providers: [Mtp12Service, Mtp12Resolver],
  exports: [Mtp12Service],
})
export class Mtp12Module {}
