import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { FuelType } from '../entities/fuel-type.entity';
import { FuelTypeDto } from '../dto/fuel-type.dto';
import { CreateFuelTypeInput } from '../dto/create-fuel-type.input';

@Injectable()
export class FuelTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, FuelType, FuelTypeDto);
      createMap(mapper, FuelTypeDto, FuelType);
      createMap(mapper, CreateFuelTypeInput, FuelType);
    };
  }
}
