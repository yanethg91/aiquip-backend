import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Coefficient } from '../entities/coefficient.entity';
import { CoefficientDto } from '../dto/coefficient.dto';
import { CreateCoefficientInput } from '../dto/create-coefficient.input';

@Injectable()
export class CoefficientProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Coefficient, CoefficientDto);
      createMap(mapper, CoefficientDto, Coefficient);
      createMap(mapper, CreateCoefficientInput, Coefficient);
    };
  }
}
