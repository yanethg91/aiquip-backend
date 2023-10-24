import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPersonTypeDto } from './legal-person-type.dto';

@ObjectType()
export class LegalPersonTypePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [LegalPersonTypeDto])
  items: LegalPersonTypeDto[];
}
