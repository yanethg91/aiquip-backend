import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateNt3Input } from './create-nt3.input';

@InputType()
export class UpdateNt3Input extends PartialType(CreateNt3Input) {
  @Field(() => ID)
  id: string;
}
