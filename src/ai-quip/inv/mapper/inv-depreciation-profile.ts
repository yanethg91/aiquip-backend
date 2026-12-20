import { Mapper, createMap } from '@automapper/core';
import { InvDepreciation } from '../entities/inv-depreciation.entity';
import { InvDepreciationDto } from '../dto/inv-depreciation.dto';

export const invDepreciationProfile = (mapper: Mapper) => {
  createMap(mapper, InvDepreciation, InvDepreciationDto);
};
