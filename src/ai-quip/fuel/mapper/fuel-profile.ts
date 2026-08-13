import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Fuel } from '../entities/fuel.entity';
import { FuelDto } from '../dto/fuel.dto';
import { CreateFuelInput } from '../dto/create-fuel.input';

@Injectable()
export class FuelProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Fuel, FuelDto);
      createMap(mapper, FuelDto, Fuel);
      createMap(mapper, CreateFuelInput, Fuel);
    };
  }
}
