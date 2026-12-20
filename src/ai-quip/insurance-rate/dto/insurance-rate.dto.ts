import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class InsuranceRateDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('InsuranceRate id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único de la tasa de seguro' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre de la tasa de seguro' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Tasa (ej: 0.03 = 3%)' })
  @AutoMap()
  rate: number;

  @Field(() => String, { description: 'Fecha de vigencia' })
  @AutoMap()
  effectiveDate: string;
}
