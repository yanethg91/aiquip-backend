import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateTaxTypeInput } from './create-tax-type.input';

@InputType()
export class UpdateTaxTypeInput extends PartialType(CreateTaxTypeInput) {
  @Field(() => String, { description: 'ID del impuesto', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
