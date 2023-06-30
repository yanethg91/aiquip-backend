import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateModelInput } from '../dto/create-model.input';
import { ModelDto } from '../dto/model.dto';
import { UpdateModelInput } from '../dto/update-model.input';
import { Model } from '../entities/model.entity';

@Injectable()
export class ModelProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Model, ModelDto);
      createMap(mapper, ModelDto, Model);
      createMap(mapper, CreateModelInput, Model);
      createMap(mapper, UpdateModelInput, Model);
    };
  }
}
