import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { BrandDto } from '../dto/brand.dto';
import { CreateBrandInput } from '../dto/create-brand.input';
import { UpdateBrandInput } from '../dto/update-brand.input';
import { Brand } from '../entities/brand.entity';

@Injectable()
export class BrandProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Brand, BrandDto);
      createMap(mapper, BrandDto, Brand);
      createMap(mapper, CreateBrandInput, Brand);
      createMap(mapper, UpdateBrandInput, Brand);
    };
  }
}
