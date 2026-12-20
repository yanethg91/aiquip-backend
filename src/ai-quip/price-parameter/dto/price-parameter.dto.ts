import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class PriceParameterDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PriceParameter id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único del parámetro' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre del parámetro' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Valor del parámetro' })
  @AutoMap()
  value: number;

  @Field({ description: 'Unidad (ej: $/L, $/kWh, $/kg)' })
  @AutoMap()
  unit: string;

  @Field(() => String, { description: 'Fecha de vigencia' })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Fuente del precio', nullable: true })
  @AutoMap()
  source: string;
}
