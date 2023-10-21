import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class LegalPersonType {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
