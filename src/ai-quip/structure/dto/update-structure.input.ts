import { CreateStructureInput } from './create-structure.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateStructureInput extends PartialType(CreateStructureInput) {
  @Field(() => Int)
  id: number;
}
