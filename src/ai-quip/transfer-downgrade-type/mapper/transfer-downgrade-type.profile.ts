import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { TransferDowngradeType } from '../entities/transfer-downgrade-type.entity';
import { TransferDowngradeTypeDto } from '../dto/transfer-downgrade-type.dto';
import { CreateTransferDowngradeTypeInput } from '../dto/create-transfer-downgrade-type.input';
import { UpdateTransferDowngradeTypeInput } from '../dto/update-transfer-downgrade-type.input';

@Injectable()
export class TransferDowngradeTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TransferDowngradeType, TransferDowngradeTypeDto);
      createMap(mapper, TransferDowngradeTypeDto, TransferDowngradeType);
      createMap(
        mapper,
        CreateTransferDowngradeTypeInput,
        TransferDowngradeType,
      );
      createMap(
        mapper,
        UpdateTransferDowngradeTypeInput,
        TransferDowngradeType,
      );
    };
  }
}
