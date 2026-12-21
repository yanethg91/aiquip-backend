import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp12Input } from './create-mtp12.input';

@InputType()
export class UpdateMtp12Input extends PartialType(CreateMtp12Input) {
  @Field(() => ID)
  id: string;
}
