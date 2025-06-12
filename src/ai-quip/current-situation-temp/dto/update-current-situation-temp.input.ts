import { CreateCurrentSituationTempInput } from './create-current-situation-temp.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateCurrentSituationTempInput extends PartialType(
  CreateCurrentSituationTempInput,
) {
  @Field(() => Int)
  id: number;
}
