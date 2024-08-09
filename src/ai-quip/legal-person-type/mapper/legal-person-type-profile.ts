import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { LegalPersonType } from '../entities/legal-person-type.entity';
import { LegalPersonTypeDto } from '../dto/legal-person-type.dto';
import { UpdateLegalPersonTypeInput } from '../dto/update-legal-person-type.input';
import { CreateLegalPersonTypeInput } from '../dto/create-legal-person-type.input';

@Injectable()
export class LegalPersonTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, LegalPersonType, LegalPersonTypeDto);
      createMap(mapper, LegalPersonTypeDto, LegalPersonType);
      createMap(mapper, CreateLegalPersonTypeInput, LegalPersonType);
      createMap(mapper, UpdateLegalPersonTypeInput, LegalPersonType);
    };
  }
}
