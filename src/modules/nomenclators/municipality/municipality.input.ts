import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Municipality } from './municipality.entity';

@InputType()
export class CreateMunicipalityInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true, description: 'id de Province' })
  provinceId?: string;
}

@InputType()
export class UpdateMunicipalityInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true, description: 'id de Province' })
  provinceId?: string;
}
