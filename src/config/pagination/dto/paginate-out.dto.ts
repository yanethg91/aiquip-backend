import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PaginateOutDTO<T> {
  count: number;

  items: T[];
}
