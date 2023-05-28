import { ObjectType, Field } from '@nestjs/graphql';
import { ModelDto } from './model.dto';

@ObjectType()
export class ModelPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [ModelDto])
  items: ModelDto[];
}
