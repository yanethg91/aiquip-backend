import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateSalaryGroupInput {
  @Field({ description: 'Código único del grupo salarial', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre del grupo salarial', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field(() => Number, {
    description: 'Nivel jerárquico (1=básico)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  level: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
