import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from '@nestjs/class-validator';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateLegalPersonTypeInput {
  @Field({ description: 'Código único.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  code: string;

  @Field({ description: 'Tipo de estructura organizativa. [OACE, OSDE, ect].' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  initials: string;

  @Field({
    description: 'Nombre completo del tipo de estructura organizativa.',
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  name: string;
}
