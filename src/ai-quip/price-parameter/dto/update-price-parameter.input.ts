import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreatePriceParameterInput } from './create-price-parameter.input';

@InputType()
export class UpdatePriceParameterInput extends PartialType(
  CreatePriceParameterInput,
) {
  @Field(() => String, { description: 'ID del parámetro', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
