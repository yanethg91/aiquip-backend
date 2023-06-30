import { Field, ObjectType } from '@nestjs/graphql';
import { DowngradeComponentStateDto } from './downgrade-component-state.dto';

@ObjectType()
export class DowngradeComponentStatePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [DowngradeComponentStateDto])
  items: DowngradeComponentStateDto[];
}
