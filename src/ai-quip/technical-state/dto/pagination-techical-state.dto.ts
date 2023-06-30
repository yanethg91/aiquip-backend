import { Field, ObjectType } from '@nestjs/graphql';
import { TechnicalStateDto } from './technical-states.dto';

@ObjectType()
export class TechnicalStatePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [TechnicalStateDto])
  items: TechnicalStateDto[];
}
