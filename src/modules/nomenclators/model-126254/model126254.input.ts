import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Model126254 } from './model126254.entity';

@InputType()
export class CreateModel126254Input {
  @Field(() => String, { nullable: true })
  item?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true, description: 'id de Uom' })
  uomId?: string;
}

@InputType()
export class UpdateModel126254Input {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  item?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true, description: 'id de Uom' })
  uomId?: string;
}
