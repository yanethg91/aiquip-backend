import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AnalysisC38_1 } from '../entities/analysis-c38-1.entity';
import { AnalysisC38_1Dto } from '../dto/analysis-c38-1.dto';
import { CreateAnalysisC38_1Input } from '../dto/create-analysis-c38-1.input';
import { UpdateAnalysisC38_1Input } from '../dto/update-analysis-c38-1.input';

@Injectable()
export class AnalysisC38_1Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, AnalysisC38_1, AnalysisC38_1Dto);
      createMap(mapper, AnalysisC38_1Dto, AnalysisC38_1);
      createMap(mapper, CreateAnalysisC38_1Input, AnalysisC38_1);
      createMap(mapper, UpdateAnalysisC38_1Input, AnalysisC38_1);
    };
  }
}
