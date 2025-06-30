import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPersonRequestsDto } from './legal-person-requests.dto';

@ObjectType()
export class LegalPersonPaginationRequestsDto {
  @Field()
  count: number;

  @Field(() => [LegalPersonRequestsDto])
  items: LegalPersonRequestsDto[];
}
