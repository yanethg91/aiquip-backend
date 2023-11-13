import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { OperationDto } from '../dto/operation.dtos';
import { Operation } from '../entities/operation.entity';
import { CreateOperationInput } from '../dto/create-operation.input';
import { UpdateOperationInput } from '../dto/update-operation.input';

@Injectable()
export class OperationProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Operation, OperationDto);
      createMap(mapper, OperationDto, Operation);
      createMap(mapper, CreateOperationInput, Operation);
      createMap(mapper, UpdateOperationInput, Operation);
    };
  }
}
