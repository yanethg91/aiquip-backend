import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { EngineTypeRules } from '../../../config/rules/engine-type.rules';

@InputType()
export class CreateFuelTypeInput {
  @Field({
    description: 'Nombre',
    nullable: false,
  })
  @AutoMap()
  @MaxLength(100)
  @IsNotEmpty()
  @IsString()
  name: string;
}
