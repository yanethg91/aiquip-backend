import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp10 } from './mtp10.entity';
import { Mtp10Service } from './mtp10.service';
import { Mtp10Resolver } from './mtp10.resolver';
import { Mtp9Module } from '../mtp9/mtp9.module';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp10]), Mtp9Module],
  providers: [Mtp10Service, Mtp10Resolver],
  exports: [Mtp10Service],
})
export class Mtp10Module {}
