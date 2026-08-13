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
export class CreateGreaseInput {
  @Field({ description: 'Nombre de la grasa', nullable: false })
  @AutoMap()
  @MaxLength(150)
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => String, { description: 'ID del tipo de grasa', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  greaseTypeId: string;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  manufacturer?: string;

  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  partNumber?: string;
}
