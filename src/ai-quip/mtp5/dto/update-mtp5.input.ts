import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp5Input } from './create-mtp5.input';

@InputType()
export class UpdateMtp5Input extends PartialType(CreateMtp5Input) {
  @Field(() => ID)
  id: string;
}
