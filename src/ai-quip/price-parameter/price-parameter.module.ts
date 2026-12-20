import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PriceParameter } from './entities/price-parameter.entity';
import { PriceParameterService } from './price-parameter.service';
import { PriceParameterResolver } from './price-parameter.resolver';
import { PriceParameterProfile } from './mapper/price-parameter-profile';

@Module({
  imports: [TypeOrmModule.forFeature([PriceParameter])],
  providers: [
    PriceParameterService,
    PriceParameterResolver,
    PriceParameterProfile,
  ],
  exports: [PriceParameterService],
})
export class PriceParameterModule {}
