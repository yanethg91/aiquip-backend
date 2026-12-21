import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateNt2Input } from './create-nt2.input';

@InputType()
export class UpdateNt2Input extends PartialType(CreateNt2Input) {
  @Field(() => ID)
  id: string;
}
