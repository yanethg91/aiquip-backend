import { CreateLegalPersonInput } from './create-legal-person.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateLegalPersonInput extends PartialType(CreateLegalPersonInput) {
  @Field(() => Int)
  id: number;
}
