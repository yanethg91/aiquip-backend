import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Coefficient, TypeEnum } from './coefficient.entity';

@InputType()
export class CreateCoefficientInput {
  @Field(() => String, { nullable: true })
  type?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => TypeEnum, { nullable: true })
  type?: TypeEnum;
}

@InputType()
export class UpdateCoefficientInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  type?: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => Number, { nullable: true })
  value?: number;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => TypeEnum, { nullable: true })
  type?: TypeEnum;
}
