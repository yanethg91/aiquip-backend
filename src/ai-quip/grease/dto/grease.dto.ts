import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GreaseType } from '../../grease-type/entities/grease-type.entity';

@ObjectType()
export class GreaseDto {
  @Field(() => String, {
    description: 'ID de la grasa',
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre de la grasa' })
  @AutoMap()
  name: string;

  @Field(() => GreaseType, { description: 'Tipo de grasa', nullable: false })
  @AutoMap()
  greaseType: GreaseType;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  manufacturer: string;

  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  partNumber: string;
}
