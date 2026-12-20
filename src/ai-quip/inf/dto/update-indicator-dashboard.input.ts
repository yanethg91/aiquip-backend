import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateIndicatorDashboardInput } from './create-indicator-dashboard.input';

@InputType()
export class UpdateIndicatorDashboardInput extends PartialType(
  CreateIndicatorDashboardInput,
) {
  @Field()
  id: string;
}
