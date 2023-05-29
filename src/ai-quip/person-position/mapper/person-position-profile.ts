import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { PersonPosition } from '../entities/person-position.entity';
import { PersonPositionDto } from '../dto/person-position.dto';
import { CreatePersonPositionInput } from '../dto/create-person-position.input';
import { UpdatePersonPositionInput } from '../dto/update-person-position.input';

@Injectable()
export class PersonPositionProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, PersonPosition, PersonPositionDto);
      createMap(mapper, PersonPositionDto, PersonPosition);
      createMap(mapper, CreatePersonPositionInput, PersonPosition);
      createMap(mapper, UpdatePersonPositionInput, PersonPosition);
    };
  }
}
