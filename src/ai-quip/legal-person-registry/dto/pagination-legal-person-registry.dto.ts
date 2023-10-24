import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPersonRegistryDto } from './legal-person-registry.dto';

@ObjectType()
export class LegalPersonRegistryPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [LegalPersonRegistryDto])
  items: LegalPersonRegistryDto[];
}
