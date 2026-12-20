import { Module } from '@nestjs/common';
import { ProductionC33Service } from './production-c33.service';
import { ProductionC33Resolver } from './production-c33.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductionC33 } from './entities/production-c33.entity';
import { ProductionC33Profile } from './mapper/production-c33-profile';

@Module({
  imports: [TypeOrmModule.forFeature([ProductionC33])],
  providers: [
    ProductionC33Resolver,
    ProductionC33Service,
    ProductionC33Profile,
  ],
  exports: [ProductionC33Service],
})
export class ProductionC33Module {}
