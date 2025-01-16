import { Field, ObjectType } from '@nestjs/graphql';
import { RequestForDowngradeStateDto } from './request-for-downgrade-state.dto';

@ObjectType()
export class RequestForDowngradeStatePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [RequestForDowngradeStateDto])
  items: RequestForDowngradeStateDto[];
}
