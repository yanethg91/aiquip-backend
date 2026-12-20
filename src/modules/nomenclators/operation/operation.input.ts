import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Operation } from './operation.entity';

@InputType()
export class CreateOperationInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true, description: 'id de Uom' })
  uomId?: string;
}

@InputType()
export class UpdateOperationInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  code?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true, description: 'id de Uom' })
  uomId?: string;
}
