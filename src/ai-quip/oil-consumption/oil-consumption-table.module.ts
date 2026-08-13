import { Module } from '@nestjs/common';
import { ConsumptionOilType, OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { OilConsumptionTableService } from './oil-consumption-table.service';
import { OilConsumptionTableResolver } from './oil-consumption-table.resolver';
import { AutomapperModule } from '@automapper/nestjs';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { OilConsumptionProfile } from './mapper/oil-consumption-profile';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(ConsumptionOilType, {
  name: 'ConsumptionOilType',
});

@Module({
  imports: [DataSourceConnection, AutomapperModule],
  providers: [
    OilConsumptionTableService,
    OilConsumptionTableResolver,
    OilConsumptionProfile,
  ],
  exports: [OilConsumptionTableService],
})
export class OilConsumptionTableModule {}
