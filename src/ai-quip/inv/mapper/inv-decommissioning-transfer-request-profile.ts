import { Mapper, createMap } from '@automapper/core';
import { InvDecommissioningTransferRequest } from '../entities/inv-decommissioning-transfer-request.entity';
import { InvDecommissioningTransferRequestDto } from '../dto/inv-decommissioning-transfer-request.dto';

export const invDecommissioningTransferRequestProfile = (mapper: Mapper) => {
  createMap(
    mapper,
    InvDecommissioningTransferRequest,
    InvDecommissioningTransferRequestDto,
  );
};
