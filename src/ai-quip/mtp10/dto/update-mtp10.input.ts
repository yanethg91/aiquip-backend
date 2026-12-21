import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp10Input } from './create-mtp10.input';

@InputType()
export class UpdateMtp10Input extends PartialType(CreateMtp10Input) {
  @Field(() => ID)
  id: string;
}
