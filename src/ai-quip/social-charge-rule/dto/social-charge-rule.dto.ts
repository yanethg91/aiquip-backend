import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class SocialChargeRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('SocialChargeRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({
    description: 'Nombre de la regla de cargas sociales',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Field(() => Number, {
    description: 'Porcentaje (ej: 0.15 = 15%)',
    nullable: false,
  })
  @AutoMap()
  percentage: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
