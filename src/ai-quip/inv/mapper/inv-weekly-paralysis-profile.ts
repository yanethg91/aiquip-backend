import { Mapper, createMap } from '@automapper/core';
import { InvWeeklyParalysis } from '../entities/inv-weekly-paralysis.entity';
import { InvWeeklyParalysisDto } from '../dto/inv-weekly-paralysis.dto';

export const invWeeklyParalysisProfile = (mapper: Mapper) => {
  createMap(mapper, InvWeeklyParalysis, InvWeeklyParalysisDto);
};
