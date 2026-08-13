import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Grease } from '../entities/grease.entity';
import { GreaseDto } from '../dto/grease.dto';
import { CreateGreaseInput } from '../dto/create-grease.input';

@Injectable()
export class GreaseProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Grease, GreaseDto);
      createMap(mapper, GreaseDto, Grease);
      createMap(mapper, CreateGreaseInput, Grease);
    };
  }
}
