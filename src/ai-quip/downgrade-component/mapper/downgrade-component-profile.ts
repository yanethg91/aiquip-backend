import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateDowngradeComponentInput } from '../dto/create-downgrade-component.input';
import { DowngradeComponentDto } from '../dto/downgrade-component.dto';
import { UpdateDowngradeComponentInput } from '../dto/update-downgrade-component.input';
import { DowngradeComponent } from '../entities/downgrade-component.entity';

@Injectable()
export class DowngradeComponentProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, DowngradeComponent, DowngradeComponentDto);
      createMap(mapper, DowngradeComponentDto, DowngradeComponent);
      createMap(mapper, CreateDowngradeComponentInput, DowngradeComponent);
      createMap(mapper, UpdateDowngradeComponentInput, DowngradeComponent);
    };
  }
}
