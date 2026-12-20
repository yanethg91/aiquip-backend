import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp10Warning } from './entities/mtp10.entity';
import { Mtp10Service } from './mtp10.service';
import { Mtp10Resolver } from './mtp10.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp10Warning])],
  providers: [Mtp10Service, Mtp10Resolver],
  exports: [Mtp10Service],
})
export class Mtp10Module {}
