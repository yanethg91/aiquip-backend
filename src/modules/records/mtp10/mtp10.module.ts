import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp10 } from './mtp10.entity';
import { Mtp10Service } from './mtp10.service';
import { Mtp10Resolver } from './mtp10.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp10])],
  providers: [Mtp10Service, Mtp10Resolver],
  exports: [Mtp10Service],
})
export class Mtp10Module {}
