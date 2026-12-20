import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateT4Input } from './create-t4.input';

@InputType()
export class UpdateT4Input extends PartialType(CreateT4Input) {
  @Field(() => Int)
  id: number;
}
