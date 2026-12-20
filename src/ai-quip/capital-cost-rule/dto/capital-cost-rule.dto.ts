import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class CapitalCostRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('CapitalCostRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({
    description: 'Nombre de la regla de costo de capital',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Field(() => Number, {
    description: 'Tasa de interes anual',
    nullable: false,
  })
  @AutoMap()
  annualInterestRate: number;

  @Field(() => Number, { description: 'Fraccion financiada', nullable: false })
  @AutoMap()
  financedPercentage: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
