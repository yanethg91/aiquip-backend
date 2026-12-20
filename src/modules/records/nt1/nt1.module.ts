import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nt1 } from './nt1.entity';
import { Nt1Service } from './nt1.service';
import { Nt1Resolver } from './nt1.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Nt1])],
  providers: [Nt1Service, Nt1Resolver],
  exports: [Nt1Service],
})
export class Nt1Module {}
