import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { OilConsumptionTable } from '../entities/oil-consumption-table.entity';
import { OilConsumptionTableDto } from '../dto/oil-consumption-table.dto';
import { OilConsumptionRange } from '../entities/oil-consumption-range.entity';
import { OilConsumptionRangeDto } from '../dto/oil-consumption-range.dto';
import { CreateOilConsumptionTableInput } from '../dto/create-oil-consumption-table.input';

@Injectable()
export class OilConsumptionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, OilConsumptionTable, OilConsumptionTableDto);
      createMap(mapper, OilConsumptionTableDto, OilConsumptionTable);
      createMap(mapper, OilConsumptionRange, OilConsumptionRangeDto);
      createMap(mapper, OilConsumptionRangeDto, OilConsumptionRange);
      createMap(mapper, CreateOilConsumptionTableInput, OilConsumptionTable);
    };
  }
}
