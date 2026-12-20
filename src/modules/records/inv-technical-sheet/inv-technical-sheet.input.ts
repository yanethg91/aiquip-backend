import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvTechnicalSheetInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => Number, { nullable: true })
  motorPower?: number;
  @Field(() => String, { nullable: true })
  motorBrand?: string;
  @Field(() => String, { nullable: true })
  motorModel?: string;
  @Field(() => String, { nullable: true })
  motorSerial?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  baseParameters?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvTechnicalSheetInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => Number, { nullable: true })
  motorPower?: number;
  @Field(() => String, { nullable: true })
  motorBrand?: string;
  @Field(() => String, { nullable: true })
  motorModel?: string;
  @Field(() => String, { nullable: true })
  motorSerial?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  baseParameters?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
