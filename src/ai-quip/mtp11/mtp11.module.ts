import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp11FuelLogbook } from './entities/mtp11.entity';
import { Mtp11Service } from './mtp11.service';
import { Mtp11Resolver } from './mtp11.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp11FuelLogbook])],
  providers: [Mtp11Service, Mtp11Resolver],
  exports: [Mtp11Service],
})
export class Mtp11Module {}
