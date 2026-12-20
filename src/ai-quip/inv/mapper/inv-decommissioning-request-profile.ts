import { Mapper, createMap } from '@automapper/core';
import { InvDecommissioningRequest } from '../entities/inv-decommissioning-request.entity';
import { InvDecommissioningRequestDto } from '../dto/inv-decommissioning-request.dto';

export const invDecommissioningRequestProfile = (mapper: Mapper) => {
  createMap(mapper, InvDecommissioningRequest, InvDecommissioningRequestDto);
};
