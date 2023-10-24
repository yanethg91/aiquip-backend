import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentDto } from './equipment.dto';

@ObjectType()
export class EquipmentPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentDto])
  items: EquipmentDto[];
}
