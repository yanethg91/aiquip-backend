import { Field, ObjectType } from '@nestjs/graphql';
import { PersonPositionDto } from './person-position.dto';

@ObjectType()
export class PersonPositionPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [PersonPositionDto])
  items: PersonPositionDto[];
}
