import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { TechLowType } from '../entities/tech-low-type.entity';
import { TechLowTypeDto } from '../dto/tech-low-type.dto';
import { CreateTechLowTypeInput } from '../dto/create-tech-low-type.input';
import { UpdateWorkflowStatusInput } from '../../workflow-status/dto/update-workflow-status.input';

export class TechLowTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TechLowType, TechLowTypeDto);
      createMap(mapper, TechLowTypeDto, TechLowType);
      createMap(mapper, CreateTechLowTypeInput, TechLowType);
      createMap(mapper, UpdateWorkflowStatusInput, TechLowType);
    };
  }
}
