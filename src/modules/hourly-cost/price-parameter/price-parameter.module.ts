import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PriceParameter } from './price-parameter.entity';
import { PriceParameterService } from './price-parameter.service';
import { PriceParameterResolver } from './price-parameter.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([PriceParameter])],
  providers: [PriceParameterService, PriceParameterResolver],
  exports: [PriceParameterService],
})
export class PriceParameterModule {}
