import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp13Input } from './create-mtp13.input';

@InputType()
export class UpdateMtp13Input extends PartialType(CreateMtp13Input) {
  @Field(() => ID)
  id: string;
}
