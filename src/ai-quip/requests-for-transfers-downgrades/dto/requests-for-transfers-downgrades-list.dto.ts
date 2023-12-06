import { ObjectType, Field } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesDto } from './requests-for-transfers-downgrades.dto';

@ObjectType()
export class RequestsForTransfersDowngradesListDto {
  @Field((type) => [RequestsForTransfersDowngradesDto])
  requestsForTransfersDowngrades: RequestsForTransfersDowngradesDto[];
}
