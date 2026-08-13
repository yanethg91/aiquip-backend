import { Field, Float, InputType } from '@nestjs/graphql';

@InputType()
export class RangeInput {
  @Field(() => String, { nullable: true })
  id?: string;

  @Field(() => Float)
  powerInferior: number;

  @Field(() => Float)
  powerSuperior: number;

  @Field(() => Float)
  consumptionValue: number;
}

@InputType()
export class SaveRangesInput {
  @Field()
  tableId: string;

  @Field(() => [RangeInput])
  ranges: RangeInput[];

  @Field(() => Float, { nullable: true })
  initialPower?: number;

  @Field(() => Float, { nullable: true })
  powerRange?: number;
}
