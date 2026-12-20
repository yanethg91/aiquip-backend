import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp13 } from './mtp13.entity';
import { Mtp13Service } from './mtp13.service';
import { Mtp13Resolver } from './mtp13.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp13])],
  providers: [Mtp13Service, Mtp13Resolver],
  exports: [Mtp13Service],
})
export class Mtp13Module {}
