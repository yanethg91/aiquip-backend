import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilConsumptionTable, OilConsumptionRange } from './oil-consumption.entity';
import { OilConsumptionService } from './oil-consumption.service';
import { OilConsumptionResolver } from './oil-consumption.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([OilConsumptionTable, OilConsumptionRange])],
  providers: [OilConsumptionService, OilConsumptionResolver],
  exports: [OilConsumptionService],
})
export class OilConsumptionModule {}
