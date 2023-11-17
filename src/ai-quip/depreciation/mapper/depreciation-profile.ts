import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateDepreciationInput } from '../dto/create-depreciation.input';
import { DepreciationDto } from '../dto/depreciation.dto';
import { Depreciation } from '../entities/depreciation.entity';

@Injectable()
export class DepreciationProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Depreciation, DepreciationDto);
      createMap(mapper, DepreciationDto, Depreciation);
      createMap(mapper, CreateDepreciationInput, Depreciation);
    };
  }
}
