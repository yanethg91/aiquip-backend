import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nt4ProductionOrder } from './entities/nt4.entity';
import { Nt4Service } from './nt4.service';
import { Nt4Resolver } from './nt4.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Nt4ProductionOrder])],
  providers: [Nt4Service, Nt4Resolver],
  exports: [Nt4Service],
})
export class Nt4Module {}
