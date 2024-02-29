import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { Model126254 } from '../entities/model-126254.entity';
import { Model126254Dto } from '../dto/model-126254.dto';
import { CreateModel126254Input } from '../dto/create-model-126254.input';

@Injectable()
export class Model126254Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Model126254, Model126254Dto);
      createMap(mapper, Model126254Dto, Model126254);
      createMap(mapper, CreateModel126254Input, Model126254);
    };
  }
}
