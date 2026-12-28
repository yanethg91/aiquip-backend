import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp9 } from './mtp9.entity';
import { Mtp9Service } from './mtp9.service';
import { Mtp9Resolver } from './mtp9.resolver';
import { RgAcumuladoService } from './rg-acumulado.service';
import { Mtp6 } from '../mtp6/mtp6.entity';
import { Mtp12 } from '../mtp12/mtp12.entity';
import { Mtp13 } from '../mtp13/mtp13.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp9, Mtp6, Mtp12, Mtp13])],
  providers: [Mtp9Service, Mtp9Resolver, RgAcumuladoService],
  exports: [Mtp9Service, RgAcumuladoService],
})
export class Mtp9Module {}
