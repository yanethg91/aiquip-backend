import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp42 } from './mtp42.entity';
import { Mtp42Service } from './mtp42.service';
import { Mtp42Resolver } from './mtp42.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp42])],
  providers: [Mtp42Service, Mtp42Resolver],
  exports: [Mtp42Service],
})
export class Mtp42Module {}
