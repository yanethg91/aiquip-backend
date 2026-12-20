import { Field, ID, InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';

@InputType()
export class CreateAnalysisC35Input {
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => Number, { nullable: true })
  tariffApplied?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByWork?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByEquipment?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  verticalBalancing?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  horizontalBalancing?: any;
}

@InputType()
export class UpdateAnalysisC35Input {
  @Field(() => ID)
  id: string;
  @Field(() => String, { nullable: true })
  year?: string;
  @Field(() => String, { nullable: true })
  month?: string;
  @Field(() => String, { nullable: true })
  brigade?: string;
  @Field(() => Number, { nullable: true })
  tariffApplied?: number;
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByWork?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  chargeableTimeByEquipment?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  verticalBalancing?: any;
  @Field(() => GraphQLJSON, { nullable: true })
  horizontalBalancing?: any;
}
