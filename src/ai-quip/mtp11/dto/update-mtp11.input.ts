import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp11Input } from './create-mtp11.input';

@InputType()
export class UpdateMtp11Input extends PartialType(CreateMtp11Input) {
  @Field(() => ID)
  id: string;
}
