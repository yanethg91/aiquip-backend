import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { GreaseConsumption } from '../entities/grease-consumption.entity';
import { GreaseConsumptionDto } from '../dto/grease-consumption.dto';
import { CreateGreaseConsumptionInput } from '../dto/create-grease-consumption.input';

@Injectable()
export class GreaseConsumptionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, GreaseConsumption, GreaseConsumptionDto);
      createMap(mapper, GreaseConsumptionDto, GreaseConsumption);
      createMap(mapper, CreateGreaseConsumptionInput, GreaseConsumption);
    };
  }
}
