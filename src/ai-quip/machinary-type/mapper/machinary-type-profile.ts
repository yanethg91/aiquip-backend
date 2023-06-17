import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateMachinaryTypeInput } from '../dto/create-machinary-type.input';
import { MachinaryTypeDto } from '../dto/machinary-type.dto';
import { UpdateMachinaryTypeInput } from '../dto/update-machinary-type.input';
import { MachinaryType } from '../entities/machinary-type.entity';

@Injectable()
export class EquipmentTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, MachinaryType, MachinaryTypeDto);
      createMap(mapper, MachinaryTypeDto, MachinaryType);
      createMap(mapper, CreateMachinaryTypeInput, MachinaryType);
      createMap(mapper, UpdateMachinaryTypeInput, MachinaryType);
    };
  }
}
