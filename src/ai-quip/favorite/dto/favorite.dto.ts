import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class FavoriteDto {
  @Field()
  id: string;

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
