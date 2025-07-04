import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LegalPersonCombinedRequestsDto {
  @Field(() => String)
  requestType: string;

  @Field(() => String)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  inventaryNumber: string;

  @Field(() => String)
  transferRequestId?: string;

  @Field(() => String)
  technicalRequestId?: string;

  @Field(() => String)
  requestDate: string;

  @Field(() => String)
  state: string;
}
