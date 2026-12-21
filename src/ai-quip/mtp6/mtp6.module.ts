import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp6DailyControl } from './entities/mtp6.entity';
import { Mtp6Service } from './mtp6.service';
import { Mtp6Resolver } from './mtp6.resolver';
import { Mtp11FuelLogbook } from '../mtp11/entities/mtp11.entity';
import { Mtp10Warning } from '../mtp10/entities/mtp10.entity';
import { Mtp42Record } from '../mtp4-2/entities/mtp4-2.entity';
import { Mtp12Norm } from '../mtp12/entities/mtp12.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp6DailyControl, Mtp12Norm, Mtp42Record, Mtp10Warning, Mtp11FuelLogbook])],
  providers: [Mtp6Service, Mtp6Resolver],
  exports: [Mtp6Service],
})
export class Mtp6Module {}
