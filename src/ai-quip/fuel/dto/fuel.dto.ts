import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { FuelType } from '../../fuel-type/entities/fuel-type.entity';

@ObjectType()
export class FuelDto {
  @Field(() => String, {
    description: 'ID del combustible',
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre del combustible' })
  @AutoMap()
  name: string;

  @Field(() => FuelType, { description: 'Tipo de combustible' })
  @AutoMap()
  fuelType: FuelType;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Field({ description: 'Número de octano / referencia', nullable: true })
  @AutoMap()
  octaneRating: string;
}
