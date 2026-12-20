import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nt3OrderRegister } from './entities/nt3.entity';
import { Nt3Service } from './nt3.service';
import { Nt3Resolver } from './nt3.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Nt3OrderRegister])],
  providers: [Nt3Service, Nt3Resolver],
  exports: [Nt3Service],
})
export class Nt3Module {}
