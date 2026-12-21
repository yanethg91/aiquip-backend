import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp1Input } from './create-mtp1.input';

@InputType()
export class UpdateMtp1Input extends PartialType(CreateMtp1Input) {
  @Field(() => ID)
  id: string;
}
