import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Form126_241 } from '../entities/form-126-241.entity';
import { Form126_241Dto } from '../dto/form-126-241.dto';
import { CreateForm126_241Input } from '../dto/create-form-126-241.input';
import { UpdateForm126_241Input } from '../dto/update-form-126-241.input';

@Injectable()
export class Form126_241Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Form126_241, Form126_241Dto);
      createMap(mapper, Form126_241Dto, Form126_241);
      createMap(mapper, CreateForm126_241Input, Form126_241);
      createMap(mapper, UpdateForm126_241Input, Form126_241);
    };
  }
}
