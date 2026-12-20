import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AnalysisC37 } from '../entities/analysis-c37.entity';
import { AnalysisC37Dto } from '../dto/analysis-c37.dto';
import { CreateAnalysisC37Input } from '../dto/create-analysis-c37.input';
import { UpdateAnalysisC37Input } from '../dto/update-analysis-c37.input';

@Injectable()
export class AnalysisC37Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, AnalysisC37, AnalysisC37Dto);
      createMap(mapper, AnalysisC37Dto, AnalysisC37);
      createMap(mapper, CreateAnalysisC37Input, AnalysisC37);
      createMap(mapper, UpdateAnalysisC37Input, AnalysisC37);
    };
  }
}
