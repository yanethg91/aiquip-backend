import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class RepairRuleDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('RepairRule id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Codigo unico de la regla', nullable: false })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre de la regla de reparacion', nullable: false })
  @AutoMap()
  name: string;

  @Field(() => Number, {
    description: 'Coeficiente de reparacion',
    nullable: false,
  })
  @AutoMap()
  coefficient: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si la regla esta activa', nullable: false })
  @AutoMap()
  isActive: boolean;
}
