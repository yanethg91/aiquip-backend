import { Field, ObjectType } from "@nestjs/graphql";
import { EquipmentStandardDto } from "./equipment-standard.dto";

@ObjectType()
export class EquipmentStandardPaginationDtoOut {
  @Field()
  count: number;
  
  @Field(() => [EquipmentStandardDto])
  items: EquipmentStandardDto[];
}