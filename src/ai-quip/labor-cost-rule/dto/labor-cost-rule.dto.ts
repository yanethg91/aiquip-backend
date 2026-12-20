import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class LaborCostRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LaborCostRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de mano de obra',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Field({ description: 'Moneda del valor', nullable: false })
  @AutoMap()
  currency: string;

  @Field(() => Number, { description: 'Valor de la regla', nullable: false })
  @AutoMap()
  value: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
