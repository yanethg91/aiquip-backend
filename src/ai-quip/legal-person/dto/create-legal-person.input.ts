import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateLegalPersonInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
