import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateInvComponentInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  componentType?: string;
  @Field(() => Date, { nullable: true })
  deliveryDate?: Date;
  @Field(() => String, { nullable: true })
  componentSerial?: string;
  @Field(() => String, { nullable: true })
  componentState?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}

@InputType()
export class UpdateInvComponentInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  entityCode?: string;
  @Field(() => String, { nullable: true })
  sigla?: string;
  @Field(() => String, { nullable: true })
  componentType?: string;
  @Field(() => Date, { nullable: true })
  deliveryDate?: Date;
  @Field(() => String, { nullable: true })
  componentSerial?: string;
  @Field(() => String, { nullable: true })
  componentState?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  data?: any;
}
