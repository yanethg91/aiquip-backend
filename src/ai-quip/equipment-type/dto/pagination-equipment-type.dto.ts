import { ObjectType, Field } from '@nestjs/graphql';
import { EquipmentType } from '../entities/equipment-type.entity';
import { EquipmentTypeDto } from './equipment-type.dto';

@ObjectType()
export class EquipmentTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentType])
  items: EquipmentTypeDto[];
}
