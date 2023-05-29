import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { EngineType } from '../entities/engine-type.entity';
import { EngineTypeDto } from '../dto/engine-type.dto';
import { CreateEngineTypeInput } from '../dto/create-engine-type.input';
import { UpdateEngineTypeInput } from '../dto/update-engine-type.input';

@Injectable()
export class EngineTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, EngineType, EngineTypeDto);
      createMap(mapper, EngineTypeDto, EngineType);
      createMap(mapper, CreateEngineTypeInput, EngineType);
      createMap(mapper, UpdateEngineTypeInput, EngineType);
    };
  }
}
