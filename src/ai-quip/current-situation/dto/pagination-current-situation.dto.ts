import { Field, ObjectType } from '@nestjs/graphql';
import { CurrentSituationDto } from './current-situation.dto';

@ObjectType()
export class CurrentSituationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [CurrentSituationDto])
  items: CurrentSituationDto[];
}
