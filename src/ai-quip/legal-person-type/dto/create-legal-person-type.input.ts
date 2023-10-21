import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateLegalPersonTypeInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
