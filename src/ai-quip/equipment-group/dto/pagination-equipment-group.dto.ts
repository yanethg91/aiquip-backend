import { ObjectType, Field } from '@nestjs/graphql';
import { EquipmentGroup } from '../entities/equipment-group.entity';
import { EquipmentGroupDto } from './equipment-group.dto';

@ObjectType()
export class EquipmentGroupPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentGroup])
  items: EquipmentGroupDto[];
}
