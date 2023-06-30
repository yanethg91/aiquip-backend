import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentTypeDto } from './equipment-type.dto';

@ObjectType()
export class EquipmentTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentTypeDto])
  items: EquipmentTypeDto[];
}
