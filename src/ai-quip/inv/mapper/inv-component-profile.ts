import { Mapper, createMap } from '@automapper/core';
import { InvComponent } from '../entities/inv-component.entity';
import { InvComponentDto } from '../dto/inv-component.dto';

export const invComponentProfile = (mapper: Mapper) => {
  createMap(mapper, InvComponent, InvComponentDto);
};
