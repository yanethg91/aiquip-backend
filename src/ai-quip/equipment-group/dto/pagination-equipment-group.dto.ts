import { ObjectType, Field } from '@nestjs/graphql';
import { EquipmentGroupDto } from './equipment-group.dto';

@ObjectType()
export class EquipmentGroupPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentGroupDto])
  items: EquipmentGroupDto[];
}
