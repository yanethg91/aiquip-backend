import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AnalysisC35 } from '../entities/analysis-c35.entity';
import { AnalysisC35Dto } from '../dto/analysis-c35.dto';
import { CreateAnalysisC35Input } from '../dto/create-analysis-c35.input';
import { UpdateAnalysisC35Input } from '../dto/update-analysis-c35.input';

@Injectable()
export class AnalysisC35Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, AnalysisC35, AnalysisC35Dto);
      createMap(mapper, AnalysisC35Dto, AnalysisC35);
      createMap(mapper, CreateAnalysisC35Input, AnalysisC35);
      createMap(mapper, UpdateAnalysisC35Input, AnalysisC35);
    };
  }
}
