import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import {
  createMap,
  Mapper,
  MappingProfile,
  forMember,
  mapFrom,
} from '@automapper/core';
import { Insumo } from '../entities/insumo.entity';
import { InsumoDto } from '../dto/insumo.dto';
import { InsumoPrice } from '../entities/insumo-price.entity';
import { InsumoPriceDto } from '../dto/insumo-price.dto';
import { UpdateInsumoInput } from '../dto/update-insumo.input';

@Injectable()
export class InsumoProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(
        mapper,
        Insumo,
        InsumoDto,
        forMember(
          (d) => d.currentPrice,
          mapFrom((s: Insumo) => s.prices?.[0]?.price ?? null),
        ),
      );
      createMap(mapper, InsumoPrice, InsumoPriceDto);
      createMap(mapper, UpdateInsumoInput, Insumo);
    };
  }
}
