import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class TaxRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TaxRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre de la regla de impuesto', nullable: false })
  @AutoMap()
  name: string;

  @Field(() => Number, {
    description: 'Monto anual del impuesto',
    nullable: false,
  })
  @AutoMap()
  annualAmount: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
