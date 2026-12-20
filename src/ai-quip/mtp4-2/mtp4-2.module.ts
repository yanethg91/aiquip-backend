import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp42Record } from './entities/mtp4-2.entity';
import { Mtp42Service } from './mtp4-2.service';
import { Mtp42Resolver } from './mtp4-2.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp42Record])],
  providers: [Mtp42Service, Mtp42Resolver],
  exports: [Mtp42Service],
})
export class Mtp42Module {}
