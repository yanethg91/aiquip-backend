import { AutoMap } from '@automapper/classes';
import { IsString, MaxLength, IsNotEmpty } from 'class-validator';
import { TechLowTypeRules } from '../../../config/rules/tech-low-type.rules';
import { CreateTechLowTypeInput } from './create-tech-low-type.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateTechLowTypeInput extends PartialType(
  CreateTechLowTypeInput,
) {
  @IsNotEmpty()
  @Field(() => String)
  id: string;

  @AutoMap()
  @IsString()
  @MaxLength(TechLowTypeRules.nameLength)
  @IsNotEmpty()
  @Field(() => String, { nullable: TechLowTypeRules.nameNull })
  name: string;

  @AutoMap()
  @Field(() => Int, { nullable: true })
  typeId?: number;
}
