import { Field, ObjectType } from '@nestjs/graphql';
import { DepreciationDto } from './depreciation.dto';

@ObjectType()
export class DepreciationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [DepreciationDto])
  items: DepreciationDto[];
}
