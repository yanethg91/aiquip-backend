import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp8SparePart } from './entities/mtp8.entity';
import { Mtp8Service } from './mtp8.service';
import { Mtp8Resolver } from './mtp8.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp8SparePart])],
  providers: [Mtp8Service, Mtp8Resolver],
  exports: [Mtp8Service],
})
export class Mtp8Module {}
