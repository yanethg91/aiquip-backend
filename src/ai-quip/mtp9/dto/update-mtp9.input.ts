import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp9Input } from './create-mtp9.input';

@InputType()
export class UpdateMtp9Input extends PartialType(CreateMtp9Input) {
  @Field(() => ID)
  id: string;
}
