import { ObjectType, Field } from '@nestjs/graphql';
import { DowngradeComponentDto } from './downgrade-component.dto';

@ObjectType()
export class DowngradeComponentPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [DowngradeComponentDto])
  items: DowngradeComponentDto[];
}
