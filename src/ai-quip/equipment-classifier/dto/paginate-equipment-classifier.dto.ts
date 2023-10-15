import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentClassifierDto } from './equipment-classifier.dto';

@ObjectType()
export class EquipmentClassifierPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EquipmentClassifierDto])
  items: EquipmentClassifierDto[];
}
