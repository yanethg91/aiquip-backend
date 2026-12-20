import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Province } from './province.entity';

@InputType()
export class CreateProvinceInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true, description: 'id de Country' })
  countryId?: string;
}

@InputType()
export class UpdateProvinceInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true, description: 'id de Country' })
  countryId?: string;
}
