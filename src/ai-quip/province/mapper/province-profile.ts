import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Injectable } from '@nestjs/common';
import { Province } from '../entities/province.entity';
import { ProvinceDto } from '../dto/province.dto';

@Injectable()
export class ProvinceProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Province, ProvinceDto);
      createMap(mapper, ProvinceDto, Province);
    };
  }
}
