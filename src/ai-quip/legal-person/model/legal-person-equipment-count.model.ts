import { LegalPerson } from '../entities/legal-person.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LegalPersonEquipmentCountModel extends LegalPerson {
  @Field(() => Int)
  equipmentCount: number;

  @Field(() => String)
  parentName: string;
}
