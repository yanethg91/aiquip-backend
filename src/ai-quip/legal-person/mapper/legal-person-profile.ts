import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { LegalPerson } from '../entities/legal-person.entity';
import { LegalPersonDto } from '../dto/legal-person.dto';
import { CreateLegalPersonInput } from '../dto/create-legal-person.input';
import { UpdateLegalPersonInput } from '../dto/update-legal-person.input';

@Injectable()
export class LegalPersonProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, LegalPerson, LegalPersonDto);
      createMap(mapper, LegalPersonDto, LegalPerson);
      createMap(mapper, CreateLegalPersonInput, LegalPerson);
      createMap(mapper, UpdateLegalPersonInput, LegalPerson);
    };
  }
}
