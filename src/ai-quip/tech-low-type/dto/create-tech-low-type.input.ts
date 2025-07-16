import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, MaxLength } from '@nestjs/class-validator';
import { InputType, Field, Int } from '@nestjs/graphql';
import { TechLowTypeRules } from '../../../config/rules/tech-low-type.rules';

@InputType()
export class CreateTechLowTypeInput {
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
