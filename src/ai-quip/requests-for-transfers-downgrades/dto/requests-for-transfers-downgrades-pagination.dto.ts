import { ObjectType, Field } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesDto } from './requests-for-transfers-downgrades.dto';

@ObjectType()
export class RequestsForTransfersDowngradesPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [RequestsForTransfersDowngradesDto])
  items: RequestsForTransfersDowngradesDto[];
}
