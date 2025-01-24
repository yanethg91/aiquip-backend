import { Field, ObjectType } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesDto } from './requests-for-technical-downgrades.dto';

@ObjectType()
export class RequestsForTechnicalDowngradesPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [RequestsForTechnicalDowngradesDto])
  items: RequestsForTechnicalDowngradesDto[];
}
