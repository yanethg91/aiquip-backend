import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nt1Reception } from './entities/nt1.entity';
import { Nt1Service } from './nt1.service';
import { Nt1Resolver } from './nt1.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Nt1Reception])],
  providers: [Nt1Service, Nt1Resolver],
  exports: [Nt1Service],
})
export class Nt1Module {}
