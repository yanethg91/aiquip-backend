import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { RequestsForTechnicalDowngrades } from '../entities/requests-for-technical-downgrades.entity';
import { RequestsForTechnicalDowngradesDto } from '../dto/requests-for-technical-downgrades.dto';
import { CreateRequestsForTechnicalDowngradesInput } from '../dto/requests-for-technical-downgrades-create-input';

@Injectable()
export class RequestsForTechnicalDowngradesProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(
        mapper,
        RequestsForTechnicalDowngrades,
        RequestsForTechnicalDowngradesDto,
      );
      createMap(
        mapper,
        RequestsForTechnicalDowngradesDto,
        RequestsForTechnicalDowngrades,
      );
      createMap(
        mapper,
        CreateRequestsForTechnicalDowngradesInput,
        RequestsForTechnicalDowngrades,
      );
    };
  }
}
