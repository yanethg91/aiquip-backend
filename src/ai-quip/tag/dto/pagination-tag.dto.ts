import { Field, ObjectType } from '@nestjs/graphql';
import { TagDto } from './tag.dto';

@ObjectType()
export class TagPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [TagDto])
  items: TagDto[];
}
