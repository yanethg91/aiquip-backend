import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateNt4Input } from './create-nt4.input';

@InputType()
export class UpdateNt4Input extends PartialType(CreateNt4Input) {
  @Field(() => Int)
  id: number;
}
