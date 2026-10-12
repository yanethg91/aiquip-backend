import { Module } from '@nestjs/common';
import { GreaseConsumptionResolver } from './grease-consumption.resolver';
import { GreaseConsumptionService } from './grease-consumption.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseConsumption } from './entities/grease-consumption.entity';
import { GreaseConsumptionProfile } from './mapper/grease-consumption-profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([GreaseConsumption]),
  ],
  providers: [
    GreaseConsumptionResolver,
    GreaseConsumptionService,
    GreaseConsumptionProfile,
  ],
})
export class GreaseConsumptionModule {}
