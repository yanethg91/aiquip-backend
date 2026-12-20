import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { EquipmentType } from './equipment-type.entity';

@InputType()
export class CreateEquipmentTypeInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  initials?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => Boolean, { nullable: true })
  selectedToBalance?: boolean;
  @Field(() => String, { nullable: true, description: 'id de EquipmentGroup' })
  equipmentGroupId?: string;
}

@InputType()
export class UpdateEquipmentTypeInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  initials?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => Boolean, { nullable: true })
  selectedToBalance?: boolean;
  @Field(() => String, { nullable: true, description: 'id de EquipmentGroup' })
  equipmentGroupId?: string;
}
