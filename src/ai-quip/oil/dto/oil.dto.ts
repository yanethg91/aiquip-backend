import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { OilType } from '../../oil-type/entities/oil-type.entity';
import { OilApplicationType } from '../entities/oil.entity';

@ObjectType()
export class OilDto {
  @Field(() => String, {
    description: 'ID del aceite',
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre del aceite' })
  @AutoMap()
  name: string;

  @Field(() => OilApplicationType, {
    description: 'Tipo de aplicación del aceite',
  })
  @AutoMap()
  applicationType: OilApplicationType;

  @Field(() => OilType, { description: 'Tipo de aceite' })
  @AutoMap()
  oilType: OilType;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  manufacturer: string;

  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  partNumber: string;

  @Field({ description: 'Grado de viscosidad', nullable: true })
  @AutoMap()
  viscosityGrade: string;
}
