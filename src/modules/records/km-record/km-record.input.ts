import { Field, Float, ID, InputType } from '@nestjs/graphql';

@InputType()
export class CreateKmRecordInput {
  @Field(() => String)
  equipmentId: string;

  /** Fecha del registro (ISO yyyy-mm-dd). */
  @Field(() => String)
  date: string;

  /** Km del día; debe ser >= 0. */
  @Field(() => Float, { defaultValue: 0 })
  kmDia: number;

  @Field(() => Float, { nullable: true })
  tripCount?: number;

  @Field(() => Float, { nullable: true })
  capacityTons?: number;

  @Field(() => String, { nullable: true })
  workOrderId?: string;

  @Field(() => String, { nullable: true })
  notes?: string;
}

@InputType()
export class UpdateKmRecordInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  equipmentId?: string;

  @Field(() => String, { nullable: true })
  date?: string;

  @Field(() => Float, { nullable: true })
  kmDia?: number;

  @Field(() => Float, { nullable: true })
  tripCount?: number;

  @Field(() => Float, { nullable: true })
  capacityTons?: number;

  @Field(() => String, { nullable: true })
  workOrderId?: string;

  @Field(() => String, { nullable: true })
  notes?: string;
}
