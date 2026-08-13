import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Oil } from '../entities/oil.entity';
import { OilDto } from '../dto/oil.dto';
import { CreateOilInput } from '../dto/create-oil.input';

@Injectable()
export class OilProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Oil, OilDto);
      createMap(mapper, OilDto, Oil);
      createMap(mapper, CreateOilInput, Oil);
    };
  }
}
