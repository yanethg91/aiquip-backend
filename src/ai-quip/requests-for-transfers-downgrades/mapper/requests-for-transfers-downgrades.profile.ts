import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { RequestsForTransfersDowngrades } from '../entities/requests-for-transfers-downgrades.entity';
import { RequestsForTransfersDowngradesDto } from '../dto/requests-for-transfers-downgrades.dto';
import { RequestsForTransfersDowngradesPaginationDto } from '../dto/requests-for-transfers-downgrades-pagination.dto';
import { CreateRequestsForTransfersDowngradesDto } from '../dto/requests-for-transfers-downgrades-create.dto';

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
        CreateRequestsForTransfersDowngradesDto,
        RequestsForTransfersDowngrades,
      );
    };
  }
}
