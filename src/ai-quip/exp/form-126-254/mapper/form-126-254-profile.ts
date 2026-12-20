import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Form126_254 } from '../entities/form-126-254.entity';
import { Form126_254Dto } from '../dto/form-126-254.dto';
import { CreateForm126_254Input } from '../dto/create-form-126-254.input';
import { UpdateForm126_254Input } from '../dto/update-form-126-254.input';

@Injectable()
export class Form126_254Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Form126_254, Form126_254Dto);
      createMap(mapper, Form126_254Dto, Form126_254);
      createMap(mapper, CreateForm126_254Input, Form126_254);
      createMap(mapper, UpdateForm126_254Input, Form126_254);
    };
  }
}
