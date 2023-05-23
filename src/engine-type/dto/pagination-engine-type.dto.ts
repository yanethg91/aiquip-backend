import { Field, ObjectType } from '@nestjs/graphql';
import { EngineTypeDto } from './engine-type.dto';

@ObjectType()
export class EngineTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [EngineTypeDto])
  items: EngineTypeDto[];
}
