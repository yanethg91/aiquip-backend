import { Mapper, createMap } from '@automapper/core';
import { InvTransfer } from '../entities/inv-transfer.entity';
import { InvTransferDto } from '../dto/inv-transfer.dto';

export const invTransferProfile = (mapper: Mapper) => {
  createMap(mapper, InvTransfer, InvTransferDto);
};
