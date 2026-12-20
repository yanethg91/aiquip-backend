import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateInvWeeklyParalysisInput } from './create-inv-weekly-paralysis.input';

@InputType()
export class UpdateInvWeeklyParalysisInput extends PartialType(
  CreateInvWeeklyParalysisInput,
) {
  @Field()
  id: string;
}
