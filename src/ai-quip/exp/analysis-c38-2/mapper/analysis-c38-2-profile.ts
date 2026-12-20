import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AnalysisC38_2 } from '../entities/analysis-c38-2.entity';
import { AnalysisC38_2Dto } from '../dto/analysis-c38-2.dto';
import { CreateAnalysisC38_2Input } from '../dto/create-analysis-c38-2.input';
import { UpdateAnalysisC38_2Input } from '../dto/update-analysis-c38-2.input';

@Injectable()
export class AnalysisC38_2Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, AnalysisC38_2, AnalysisC38_2Dto);
      createMap(mapper, AnalysisC38_2Dto, AnalysisC38_2);
      createMap(mapper, CreateAnalysisC38_2Input, AnalysisC38_2);
      createMap(mapper, UpdateAnalysisC38_2Input, AnalysisC38_2);
    };
  }
}
