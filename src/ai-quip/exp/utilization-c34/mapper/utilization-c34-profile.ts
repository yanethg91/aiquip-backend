import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { UtilizationC34 } from '../entities/utilization-c34.entity';
import { UtilizationC34Dto } from '../dto/utilization-c34.dto';
import { CreateUtilizationC34Input } from '../dto/create-utilization-c34.input';
import { UpdateUtilizationC34Input } from '../dto/update-utilization-c34.input';

@Injectable()
export class UtilizationC34Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, UtilizationC34, UtilizationC34Dto);
      createMap(mapper, UtilizationC34Dto, UtilizationC34);
      createMap(mapper, CreateUtilizationC34Input, UtilizationC34);
      createMap(mapper, UpdateUtilizationC34Input, UtilizationC34);
    };
  }
}
