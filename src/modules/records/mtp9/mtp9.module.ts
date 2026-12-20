import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp9 } from './mtp9.entity';
import { Mtp9Service } from './mtp9.service';
import { Mtp9Resolver } from './mtp9.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp9])],
  providers: [Mtp9Service, Mtp9Resolver],
  exports: [Mtp9Service],
})
export class Mtp9Module {}
