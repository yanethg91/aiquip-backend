import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateReportConfigInput } from './create-report-config.input';

@InputType()
export class UpdateReportConfigInput extends PartialType(
  CreateReportConfigInput,
) {
  @Field()
  id: string;
}
