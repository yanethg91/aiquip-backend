import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateGreaseTypeInput {
  @Field({ description: 'Nombre', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
