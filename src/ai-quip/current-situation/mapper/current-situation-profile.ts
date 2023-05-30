import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateCurrentSituationInput } from '../dto/create-current-situation.input';
import { CurrentSituationDto } from '../dto/current-sittuation.dto';
import { UpdateCurrentSituationInput } from '../dto/update-current-situation.input';
import { CurrentSituation } from '../entities/current-situation.entity';

@Injectable()
export class CurrentSituationProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, CurrentSituation, CurrentSituationDto);
      createMap(mapper, CurrentSituationDto, CurrentSituation);
      createMap(mapper, CreateCurrentSituationInput, CurrentSituation);
      createMap(mapper, UpdateCurrentSituationInput, CurrentSituation);
    };
  }
}
