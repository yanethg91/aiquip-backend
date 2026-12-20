import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Oil, ApplicationTypeEnum } from './oil.entity';

@InputType()
export class CreateOilInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  applicationType?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  manufacturer?: string;
  @Field(() => String, { nullable: true })
  partNumber?: string;
  @Field(() => String, { nullable: true })
  viscosityGrade?: string;
  @Field(() => String, { nullable: true, description: 'id de OilType' })
  oilTypeId?: string;
  @Field(() => ApplicationTypeEnum, { nullable: true })
  applicationType?: ApplicationTypeEnum;
}

@InputType()
export class UpdateOilInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => String, { nullable: true })
  applicationType?: string;
  @Field(() => String, { nullable: true })
  description?: string;
  @Field(() => String, { nullable: true })
  manufacturer?: string;
  @Field(() => String, { nullable: true })
  partNumber?: string;
  @Field(() => String, { nullable: true })
  viscosityGrade?: string;
  @Field(() => String, { nullable: true, description: 'id de OilType' })
  oilTypeId?: string;
  @Field(() => ApplicationTypeEnum, { nullable: true })
  applicationType?: ApplicationTypeEnum;
}
