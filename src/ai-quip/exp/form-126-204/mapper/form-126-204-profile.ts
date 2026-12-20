import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Form126_204 } from '../entities/form-126-204.entity';
import { Form126_204Dto } from '../dto/form-126-204.dto';
import { CreateForm126_204Input } from '../dto/create-form-126-204.input';
import { UpdateForm126_204Input } from '../dto/update-form-126-204.input';

@Injectable()
export class Form126_204Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Form126_204, Form126_204Dto);
      createMap(mapper, Form126_204Dto, Form126_204);
      createMap(mapper, CreateForm126_204Input, Form126_204);
      createMap(mapper, UpdateForm126_204Input, Form126_204);
    };
  }
}
