import { ObjectType, Field } from '@nestjs/graphql';
import { CurrentSituationDto } from '../dto/current-sittuation.dto';

@ObjectType()
export class CurrentSituationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [CurrentSituationDto])
  items: CurrentSituationDto[];
}
