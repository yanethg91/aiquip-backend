import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateMachineryTypeInput } from '../dto/create-Machinery-type.input';
import { MachineryTypeDto } from '../dto/Machinery-type.dto';
import { UpdateMachineryTypeInput } from '../dto/update-Machinery-type.input';
import { MachineryType } from '../entities/Machinery-type.entity';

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
