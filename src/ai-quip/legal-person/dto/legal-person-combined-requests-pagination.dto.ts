import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPersonCombinedRequestsDto } from './legal-person-combined-requests.dto';

@ObjectType()
export class LegalPersonCombinedRequestsPaginationDto {
  @Field()
  count: number;

  @Field(() => [LegalPersonCombinedRequestsDto])
  items: LegalPersonCombinedRequestsDto[];
}
