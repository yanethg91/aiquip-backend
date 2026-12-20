import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductionC33 } from './production-c33.entity';
import { ProductionC33Service } from './production-c33.service';
import { ProductionC33Resolver } from './production-c33.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([ProductionC33])],
  providers: [ProductionC33Service, ProductionC33Resolver],
  exports: [ProductionC33Service],
})
export class ProductionC33Module {}
