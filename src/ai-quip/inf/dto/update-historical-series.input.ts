import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateHistoricalSeriesInput } from './create-historical-series.input';

@InputType()
export class UpdateHistoricalSeriesInput extends PartialType(
  CreateHistoricalSeriesInput,
) {
  @Field()
  id: string;
}
