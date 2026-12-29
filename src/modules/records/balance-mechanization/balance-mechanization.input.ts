import { Field, Float, ID, InputType } from '@nestjs/graphql';

@InputType()
export class MechanizationLineInput {
  @Field(() => String)
  actividad: string;

  @Field(() => Float, { defaultValue: 0 })
  utMecanizada: number;

  @Field(() => Float, { defaultValue: 0 })
  utManual: number;

  /** RF-BAL-12: valor mecanizado de la actividad en pesos (opcional). */
  @Field(() => Float, { nullable: true })
  valorMecanizado: number;
}

@InputType()
export class CreateBalanceMechanizationInput {
  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => String)
  year: string;

  @Field(() => [MechanizationLineInput])
  activities: MechanizationLineInput[];

  @Field(() => String, { nullable: true })
  notes?: string;
}

@InputType()
export class UpdateBalanceMechanizationInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  entityCode?: string;

  @Field(() => String, { nullable: true })
  year?: string;

  @Field(() => [MechanizationLineInput], { nullable: true })
  activities?: MechanizationLineInput[];

  @Field(() => String, { nullable: true })
  notes?: string;
}
