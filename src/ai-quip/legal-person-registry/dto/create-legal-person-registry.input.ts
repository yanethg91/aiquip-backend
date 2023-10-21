import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateLegalPersonRegistryInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
