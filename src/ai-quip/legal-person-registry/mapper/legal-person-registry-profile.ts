import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { LegalPersonRegistry } from '../entities/legal-person-registry.entity';
import { LegalPersonRegistryDto } from '../dto/legal-person-registry.dto';
import { CreateLegalPersonRegistryInput } from '../dto/create-legal-person-registry.input';
import { UpdateLegalPersonRegistryInput } from '../dto/update-legal-person-registry.input';

@Injectable()
export class LegalPersonRegistryProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, LegalPersonRegistry, LegalPersonRegistryDto);
      createMap(mapper, LegalPersonRegistryDto, LegalPersonRegistry);
      createMap(mapper, CreateLegalPersonRegistryInput, LegalPersonRegistry);
      createMap(mapper, UpdateLegalPersonRegistryInput, LegalPersonRegistry);
    };
  }
}
