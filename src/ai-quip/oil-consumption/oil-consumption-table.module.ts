import { Module } from '@nestjs/common';
import { OilConsumptionTableResolver } from './oil-consumption-table.resolver';
import { OilConsumptionTableService } from './oil-consumption-table.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { OilConsumptionProfile } from './mapper/oil-consumption-profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([OilConsumptionTable, OilConsumptionRange]),
  ],
  providers: [
    OilConsumptionTableResolver,
    OilConsumptionTableService,
    OilConsumptionProfile,
  ],
})
export class OilConsumptionModule {}
