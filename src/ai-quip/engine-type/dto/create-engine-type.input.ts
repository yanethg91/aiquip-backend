import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { EngineTypeRules } from 'src/config/rules/engine-type.rules';

@InputType()
export class CreateEngineTypeInput {
  @Field({
    description: 'Nombre completo del motor.',
    nullable: EngineTypeRules.nameNull,
  })
  @AutoMap()
  @MaxLength(EngineTypeRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Iniciales del motor.',
    nullable: EngineTypeRules.initialsNull,
  })
  @AutoMap()
  @MaxLength(EngineTypeRules.initialsLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  initials: string;
}
