import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateDowngradeComponentStateInput } from '../dto/create-downgrade-component-state.input';
import { DowngradeComponentStateDto } from '../dto/downgrade-component-state.dto';
import { UpdateDowngradeComponentStateInput } from '../dto/update-downgrade-component-state.input';
import { DowngradeComponentState } from '../entities/downgrade-component-state.entity';

@Injectable()
export class DowngradeComponentStateProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, DowngradeComponentState, DowngradeComponentStateDto);
      createMap(mapper, DowngradeComponentStateDto, DowngradeComponentState);
      createMap(
        mapper,
        CreateDowngradeComponentStateInput,
        DowngradeComponentState,
      );
      createMap(
        mapper,
        UpdateDowngradeComponentStateInput,
        DowngradeComponentState,
      );
    };
  }
}
