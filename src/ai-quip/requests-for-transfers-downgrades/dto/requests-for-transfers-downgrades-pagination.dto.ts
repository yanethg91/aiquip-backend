import { ObjectType, Field } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesDto } from './requests-for-transfers-downgrades.dto';

@ObjectType()
export class RequestsForTransfersDowngradesPaginationDto {
  @Field()
  count: number;

  @Field((type) => [RequestsForTransfersDowngradesDto])
  items: RequestsForTransfersDowngradesDto[];
}
