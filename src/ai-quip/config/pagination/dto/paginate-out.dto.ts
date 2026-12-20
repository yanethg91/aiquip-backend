import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PaginateOutDto<T> {
  @Field(() => Int)
  count: number;

  items: T[];

  constructor(items: T[], count: number, page = 1, limit = 10) {
    this.items = items;
    this.count = count;
  }
}
