import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from '@nestjs/class-validator';
import { Field, InputType } from '@nestjs/graphql';
import { IsString, MaxLength, ValidateIf } from 'class-validator';
import { UomSystemRules } from '../../../config/rules/uom-system.rules';

@InputType()
export class CreateUomSystemInput {
  @Field(() => String, {
    description: 'UOM System name column',
    nullable: UomSystemRules.nameNullable,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(UomSystemRules.nameLength)
  name: string;

  @Field(() => String, {
    description: 'UOM System initials column',
    nullable: UomSystemRules.initialsNullable,
  })
  @AutoMap()
  @IsString()
  @MaxLength(UomSystemRules.initialsLength)
  @ValidateIf((object, value) => value !== undefined || null)
  initials?: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: UomSystemRules.descriptionNullable,
  })
  @AutoMap()
  @MaxLength(UomSystemRules.descriptionLength)
  @ValidateIf((object, value) => value !== undefined || null)
  description?: string;
}
