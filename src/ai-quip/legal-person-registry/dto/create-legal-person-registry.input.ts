import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from '@nestjs/class-validator';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateLegalPersonRegistryInput {
  @Field({
    description: 'Iniciales de cada registro. Ej. REEUP, REUCO, REEANE, etc.',
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  initials: string;

  @Field({ description: 'Nombre completo del registro público.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  name: string;
}
