import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateCurrentSituationTempInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
