import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateTechnicalStateInput } from '../dto/create-technical-state.input';
import { TechnicalStateDto } from '../dto/technical-states.dto';
import { UpdateTechnicalStateInput } from '../dto/update-technical-state.input';
import { TechnicalState } from '../entities/technical-state.entity';

@Injectable()
export class TechnicalStateProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TechnicalState, TechnicalStateDto);
      createMap(mapper, TechnicalStateDto, TechnicalState);
      createMap(mapper, CreateTechnicalStateInput, TechnicalState);
      createMap(mapper, UpdateTechnicalStateInput, TechnicalState);
    };
  }
}
