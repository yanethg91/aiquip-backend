import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateRepairCoeffInput } from './create-repair-coeff.input';

@InputType()
export class UpdateRepairCoeffInput extends PartialType(
  CreateRepairCoeffInput,
) {
  @Field(() => String, { description: 'ID del coeficiente', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
