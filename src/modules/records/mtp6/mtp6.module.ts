import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp6 } from './mtp6.entity';
import { Mtp6Service } from './mtp6.service';
import { Mtp6Resolver } from './mtp6.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp6])],
  providers: [Mtp6Service, Mtp6Resolver],
  exports: [Mtp6Service],
})
export class Mtp6Module {}
