import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Model126254 } from './model126254.entity';
import { Model126254Service } from './model126254.service';
import { Model126254Resolver } from './model126254.resolver';
import { UomModule } from '../../uom/uom.module';

@Module({
  imports: [TypeOrmModule.forFeature([Model126254]), UomModule],
  providers: [Model126254Service, Model126254Resolver, UomModule],
  exports: [Model126254Service],
})
export class Model126254Module {}
