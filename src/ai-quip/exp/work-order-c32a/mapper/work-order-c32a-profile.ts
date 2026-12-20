import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { WorkOrderC32A } from '../entities/work-order-c32a.entity';
import { WorkOrderC32ADto } from '../dto/work-order-c32a.dto';
import { CreateWorkOrderC32AInput } from '../dto/create-work-order-c32a.input';
import { UpdateWorkOrderC32AInput } from '../dto/update-work-order-c32a.input';

@Injectable()
export class WorkOrderC32AProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, WorkOrderC32A, WorkOrderC32ADto);
      createMap(mapper, WorkOrderC32ADto, WorkOrderC32A);
      createMap(mapper, CreateWorkOrderC32AInput, WorkOrderC32A);
      createMap(mapper, UpdateWorkOrderC32AInput, WorkOrderC32A);
    };
  }
}
