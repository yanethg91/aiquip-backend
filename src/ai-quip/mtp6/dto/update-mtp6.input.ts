import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp6Input } from './create-mtp6.input';

@InputType()
export class UpdateMtp6Input extends PartialType(CreateMtp6Input) {
  @Field(() => ID)
  id: string;
}
