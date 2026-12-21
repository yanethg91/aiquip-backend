import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateMtp42Input } from './create-mtp4-2.input';

@InputType()
export class UpdateMtp42Input extends PartialType(CreateMtp42Input) {
  @Field(() => ID)
  id: string;
}
