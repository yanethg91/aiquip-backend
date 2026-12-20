import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp13TireBattery } from './entities/mtp13.entity';
import { Mtp13Service } from './mtp13.service';
import { Mtp13Resolver } from './mtp13.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp13TireBattery])],
  providers: [Mtp13Service, Mtp13Resolver],
  exports: [Mtp13Service],
})
export class Mtp13Module {}
