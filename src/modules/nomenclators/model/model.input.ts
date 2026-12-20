import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Model } from './model.entity';

@InputType()
export class CreateModelInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true, description: 'id de Brand' })
  brandId?: string;
}

@InputType()
export class UpdateModelInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true, description: 'id de Brand' })
  brandId?: string;
}
