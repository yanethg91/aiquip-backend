import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nt2WorkOrder } from './entities/nt2.entity';
import { Nt2Service } from './nt2.service';
import { Nt2Resolver } from './nt2.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Nt2WorkOrder])],
  providers: [Nt2Service, Nt2Resolver],
  exports: [Nt2Service],
})
export class Nt2Module {}
