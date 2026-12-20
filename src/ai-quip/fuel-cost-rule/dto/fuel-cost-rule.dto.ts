import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class FuelCostRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('FuelCostRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de combustible',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Consumo por hora', nullable: false })
  @AutoMap()
  consumptionPerHour: number;

  @Field(() => Number, { description: 'Precio por unidad', nullable: false })
  @AutoMap()
  pricePerUnit: number;

  @Field({ description: 'Moneda del precio', nullable: false })
  @AutoMap()
  currency: string;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
