import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateNt1Input } from './create-nt1.input';

@InputType()
export class UpdateNt1Input extends PartialType(CreateNt1Input) {
  @Field(() => ID)
  id: string;
}
