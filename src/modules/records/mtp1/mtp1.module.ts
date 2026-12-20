import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp1 } from './mtp1.entity';
import { Mtp1Service } from './mtp1.service';
import { Mtp1Resolver } from './mtp1.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp1])],
  providers: [Mtp1Service, Mtp1Resolver],
  exports: [Mtp1Service],
})
export class Mtp1Module {}
