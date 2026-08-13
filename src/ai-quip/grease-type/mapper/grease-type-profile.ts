import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { GreaseType } from '../entities/grease-type.entity';
import { GreaseTypeDto } from '../dto/grease-type.dto';
import { CreateGreaseTypeInput } from '../dto/create-grease-type.input';

@Injectable()
export class GreaseTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, GreaseType, GreaseTypeDto);
      createMap(mapper, GreaseTypeDto, GreaseType);
      createMap(mapper, CreateGreaseTypeInput, GreaseType);
    };
  }
}
