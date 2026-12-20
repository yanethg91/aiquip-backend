import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateReportFavoriteInput {
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  filterBy?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  groupBy?: any;
  @Field(() => Boolean, { nullable: true })
  default?: boolean;
  @Field(() => Boolean, { nullable: true })
  public?: boolean;
}

@InputType()
export class UpdateReportFavoriteInput {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  name?: string;
  @Field(() => GraphQLJSON, { nullable: true })
  filterBy?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  groupBy?: any;
  @Field(() => Boolean, { nullable: true })
  default?: boolean;
  @Field(() => Boolean, { nullable: true })
  public?: boolean;
}
