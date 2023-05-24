import { Field, ObjectType } from '@nestjs/graphql';
import { CurrentSituationDto } from './current-sittuation.dto';

@ObjectType()
export class CurrentSituationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [CurrentSituationDto])
  items: CurrentSituationDto[];
}
