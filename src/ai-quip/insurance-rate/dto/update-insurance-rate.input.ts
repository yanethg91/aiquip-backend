import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateInsuranceRateInput } from './create-insurance-rate.input';

@InputType()
export class UpdateInsuranceRateInput extends PartialType(
  CreateInsuranceRateInput,
) {
  @Field(() => String, { description: 'ID de la tasa', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
