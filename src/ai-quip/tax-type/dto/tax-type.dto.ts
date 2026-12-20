import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class TaxTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TaxType id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único del tipo de impuesto' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre del impuesto' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Monto anual del impuesto' })
  @AutoMap()
  annualAmount: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
