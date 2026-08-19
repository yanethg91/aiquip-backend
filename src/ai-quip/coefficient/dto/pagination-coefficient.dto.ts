import { Field, ObjectType } from '@nestjs/graphql';
import { CoefficientDto } from './coefficient.dto';

@ObjectType()
export class CoefficientPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [CoefficientDto])
  items: CoefficientDto[];
}
