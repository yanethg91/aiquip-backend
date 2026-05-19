import { InputType, Field } from '@nestjs/graphql';
import { CreateUomInput } from 'src/ai-quip/uom/dto/create-uom.input';
import { CreateEquipmentStandardSelectedEquipmentInput } from './create-equipment-standard-selected-equipment.input';

@InputType()
export class CreateEquipmentStandardInput {
  @Field(() => String, { description: 'Id', nullable: true })
  id?: string;

  @Field(() => String, {
    description: 'Código',
    nullable: false,
  })
  code: string;

  @Field(() => Number, { description: 'Capacidad' })
  capacity: number;

  @Field(() => String, {
    description: 'Descripción de la operación',
    nullable: false,
  })
  operationDescription: string;

  @Field(() => String)
  uomId: string;

  @Field(() => [CreateEquipmentStandardSelectedEquipmentInput])
  selectedEquipments: CreateEquipmentStandardSelectedEquipmentInput[];
}
