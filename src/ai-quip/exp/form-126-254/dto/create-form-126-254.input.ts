import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { JsonScalar } from '../../../../config/graphql/json.scalars';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  Max,
} from 'class-validator';

@InputType()
export class CreateForm126_254Input {
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  @IsInt()
  @Min(1900)
  @Max(2100)
  year: number;

  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field(() => JsonScalar, {
    description: '33 indicadores del formulario 126-254',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  indicators1To33?: any;
}
