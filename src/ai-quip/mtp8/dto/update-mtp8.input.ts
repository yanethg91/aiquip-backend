import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp8Input } from './create-mtp8.input';

@InputType()
export class UpdateMtp8Input extends PartialType(CreateMtp8Input) {
  @Field(() => Int)
  id: number;
}
