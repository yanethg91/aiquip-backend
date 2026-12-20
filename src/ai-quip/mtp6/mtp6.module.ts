import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mtp6DailyControl } from './entities/mtp6.entity';
import { Mtp6Service } from './mtp6.service';
import { Mtp6Resolver } from './mtp6.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Mtp6DailyControl])],
  providers: [Mtp6Service, Mtp6Resolver],
  exports: [Mtp6Service],
})
export class Mtp6Module {}
