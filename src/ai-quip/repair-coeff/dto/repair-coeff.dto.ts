import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { RepairCategory } from '../entities/repair-coeff.entity';

@ObjectType()
export class RepairCoeffDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('RepairCoeff id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único del coeficiente' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre del coeficiente' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Valor del coeficiente (0.9 o 1.0)' })
  @AutoMap()
  value: number;

  @Field(() => RepairCategory, {
    description: 'Categoría: TERRESTRE o MARITIMO',
  })
  @AutoMap()
  category: RepairCategory;
}
