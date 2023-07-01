import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { MachineryType } from '../entities/machinery-type.entity';
import { MachineryTypeDto } from '../dto/machinery-type.dto';
import { CreateMachineryTypeInput } from '../dto/create-machinery-type.input';
import { UpdateMachineryTypeInput } from '../dto/update-machinery-type.input';

@Injectable()
export class MachineryTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, MachineryType, MachineryTypeDto);
      createMap(mapper, MachineryTypeDto, MachineryType);
      createMap(mapper, CreateMachineryTypeInput, MachineryType);
      createMap(mapper, UpdateMachineryTypeInput, MachineryType);
    };
  }
}
