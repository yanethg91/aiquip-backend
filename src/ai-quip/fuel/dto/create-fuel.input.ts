import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateFuelInput {
  @Field({ description: 'Nombre del combustible', nullable: false })
  @AutoMap()
  @MaxLength(150)
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => String, {
    description: 'ID del tipo de combustible',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  fuelTypeId: string;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @Field({ description: 'Número de octano / referencia', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  octaneRating?: string;
}
