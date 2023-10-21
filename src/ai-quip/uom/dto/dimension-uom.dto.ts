import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class Dimension {
  @Field(() => Int, {
    description: 'Dimension Length',
    nullable: true,
  })
  dimensionLength?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
  })
  dimensionMass?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
  })
  dimensionTime?: number;

  @Field(() => Int, {
    nullable: true,
    description: 'Dimension Electric Current',
  })
  dimensionElectricCurrent?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
  })
  dimensionThermodynamicTemperature?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
  })
  dimensionAmountOfSubstance?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
  })
  dimensionLuminousIntensity?: number;
}
