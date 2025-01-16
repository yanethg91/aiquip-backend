import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { RequestForDowngradeState } from '../entities/request-for-downgrade-state.entity';
import { RequestForDowngradeStateDto } from '../dto/request-for-downgrade-state.dto';
import { CreateRequestForDowngradeStateInput } from '../dto/create-request-for-downgrade-state.input';
import { UpdateRequestForDowngradeStateInput } from '../dto/update-request-for-downgrade-state.input';

@Injectable()
export class RequestForDowngradeStateProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, RequestForDowngradeState, RequestForDowngradeStateDto);
      createMap(mapper, RequestForDowngradeStateDto, RequestForDowngradeState);
      createMap(
        mapper,
        CreateRequestForDowngradeStateInput,
        RequestForDowngradeState,
      );
      createMap(
        mapper,
        UpdateRequestForDowngradeStateInput,
        RequestForDowngradeState,
      );
    };
  }
}
