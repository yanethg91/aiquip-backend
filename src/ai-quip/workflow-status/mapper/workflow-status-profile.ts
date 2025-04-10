import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { WorkflowStatus } from '../entities/workflow-status.entity';
import { WorkflowStatusDto } from '../dto/workflow-status.dto';
import { CreateWorkflowStatusInput } from '../dto/create-workflow-status.input';
import { UpdateWorkflowStatusInput } from '../dto/update-workflow-status.input';
import { Injectable } from '@nestjs/common';

@Injectable()
export class WorkflowStatusProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, WorkflowStatus, WorkflowStatusDto);
      createMap(mapper, WorkflowStatusDto, WorkflowStatus);
      createMap(mapper, CreateWorkflowStatusInput, WorkflowStatus);
      createMap(mapper, UpdateWorkflowStatusInput, WorkflowStatus);
    };
  }
}
