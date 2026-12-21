import { CreateCurrentSituationTempInput } from './create-current-situation-temp.input';
import { Field, ID, InputType, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateCurrentSituationTempInput extends PartialType(
  CreateCurrentSituationTempInput,
) {
  @Field(() => Int)
  id: string;
}
