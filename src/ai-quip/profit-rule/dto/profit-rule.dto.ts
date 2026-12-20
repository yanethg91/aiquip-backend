import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class ProfitRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('ProfitRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre de la regla de utilidad', nullable: false })
  @AutoMap()
  name: string;

  @Field(() => Number, {
    description: 'Porcentaje de utilidad',
    nullable: false,
  })
  @AutoMap()
  profitMarginPercentage: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
