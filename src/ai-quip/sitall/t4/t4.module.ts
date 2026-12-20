import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { T4Tag } from './entities/t4.entity';
import { T4Service } from './t4.service';
import { T4Resolver } from './t4.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([T4Tag])],
  providers: [T4Service, T4Resolver],
  exports: [T4Service],
})
export class T4Module {}
