import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { FuelConsumption } from '../entities/fuel-consumption.entity';
import { FuelConsumptionDto } from '../dto/fuel-consumption.dto';
import { CreateFuelConsumptionInput } from '../dto/create-fuel-consumption.input';
import { UpdateFuelConsumptionInput } from '../dto/update-fuel-consumption.input';

@Injectable()
export class FuelConsumptionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, FuelConsumption, FuelConsumptionDto);
      createMap(mapper, FuelConsumptionDto, FuelConsumption);
      createMap(mapper, CreateFuelConsumptionInput, FuelConsumption);
      createMap(mapper, UpdateFuelConsumptionInput, FuelConsumption);
    };
  }
}
