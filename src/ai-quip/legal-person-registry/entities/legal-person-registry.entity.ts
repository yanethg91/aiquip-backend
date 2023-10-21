import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class LegalPersonRegistry {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
