import { CreateLegalPersonTypeInput } from './create-legal-person-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateLegalPersonTypeInput extends PartialType(CreateLegalPersonTypeInput) {
  @Field(() => Int)
  id: number;
}
