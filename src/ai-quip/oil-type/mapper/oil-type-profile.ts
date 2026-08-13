import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { OilType } from '../entities/oil-type.entity';
import { OilTypeDto } from '../dto/oil-type.dto';
import { CreateOilTypeInput } from '../dto/create-oil-type.input';

@Injectable()
export class OilTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, OilType, OilTypeDto);
      createMap(mapper, OilTypeDto, OilType);
      createMap(mapper, CreateOilTypeInput, OilType);
    };
  }
}
