import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { ProductionC33 } from '../entities/production-c33.entity';
import { ProductionC33Dto } from '../dto/production-c33.dto';
import { CreateProductionC33Input } from '../dto/create-production-c33.input';
import { UpdateProductionC33Input } from '../dto/update-production-c33.input';

@Injectable()
export class ProductionC33Profile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, ProductionC33, ProductionC33Dto);
      createMap(mapper, ProductionC33Dto, ProductionC33);
      createMap(mapper, CreateProductionC33Input, ProductionC33);
      createMap(mapper, UpdateProductionC33Input, ProductionC33);
    };
  }
}
