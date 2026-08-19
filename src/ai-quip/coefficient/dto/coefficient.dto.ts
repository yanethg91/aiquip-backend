import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { CoefficientType } from '../entities/coefficient.entity';

@ObjectType()
export class CoefficientDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Coefficient id'),
  })
  @AutoMap()
  id: string;

  @Field(() => CoefficientType, { description: 'Tipo de coeficiente' })
  @AutoMap()
  type: CoefficientType;

  @Field({ description: 'Nombre descriptivo del coeficiente' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Valor numérico del coeficiente' })
  @AutoMap()
  value: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
