import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateFavoriteInput {
  @Field()
  default: boolean;

  @Field()
  public: boolean;

  @Field()
  filterBy: string;

  @Field()
  groupBy: string;

  @Field()
  name: string;
}
