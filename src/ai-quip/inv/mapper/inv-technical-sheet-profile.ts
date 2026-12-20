import { Mapper, createMap } from '@automapper/core';
import { InvTechnicalSheet } from '../entities/inv-technical-sheet.entity';
import { InvTechnicalSheetDto } from '../dto/inv-technical-sheet.dto';

export const invTechnicalSheetProfile = (mapper: Mapper) => {
  createMap(mapper, InvTechnicalSheet, InvTechnicalSheetDto);
};
