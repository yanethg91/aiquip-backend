import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPersonDto } from './legal-person.dto';

@ObjectType()
export class LegalPersonPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [LegalPersonDto])
  items: LegalPersonDto[];
}
