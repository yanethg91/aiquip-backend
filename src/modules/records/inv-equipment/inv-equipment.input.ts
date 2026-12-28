import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvEquipmentInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  inventoryNumber?: string;
  @Field(() => String, { nullable: true })
  uaNumber?: string;
  @Field(() => String, { nullable: true })
  serialNumber?: string;
  @Field(() => String, { nullable: true })
  motorSerial?: string;
  @Field(() => String, { nullable: true })
  chassisNumber?: string;
  @Field(() => String, { nullable: true })
  gpsNumber?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvEquipmentInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  inventoryNumber?: string;
  @Field(() => String, { nullable: true })
  uaNumber?: string;
  @Field(() => String, { nullable: true })
  serialNumber?: string;
  @Field(() => String, { nullable: true })
  motorSerial?: string;
  @Field(() => String, { nullable: true })
  chassisNumber?: string;
  @Field(() => String, { nullable: true })
  gpsNumber?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
