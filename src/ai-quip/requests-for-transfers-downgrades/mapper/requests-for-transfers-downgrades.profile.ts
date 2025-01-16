import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { RequestsForTransfersDowngrades } from '../entities/requests-for-transfers-downgrades.entity';
import { RequestsForTransfersDowngradesDto } from '../dto/requests-for-transfers-downgrades.dto';
import { CreateRequestsForTransfersDowngradesInput } from '../dto/requests-for-transfers-downgrades-create.input';

@Injectable()
export class RequestsForTransfersDowngradesProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(
        mapper,
        RequestsForTransfersDowngrades,
        RequestsForTransfersDowngradesDto,
      );
      createMap(
        mapper,
        RequestsForTransfersDowngradesDto,
        RequestsForTransfersDowngrades,
      );
      createMap(
        mapper,
        CreateRequestsForTransfersDowngradesInput,
        RequestsForTransfersDowngrades,
      );
    };
  }
}
