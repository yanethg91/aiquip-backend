import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class DepreciationRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('DepreciationRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre de la regla de depreciacion', nullable: false })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Tasa anual', nullable: false })
  @AutoMap()
  annualRate: number;

  @Field(() => Number, {
    description: 'Valor residual porcentual',
    nullable: false,
  })
  @AutoMap()
  residualValuePercentage: number;

  @Field(() => Number, { description: 'Vida util en anos', nullable: false })
  @AutoMap()
  usefulLifeYears: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
