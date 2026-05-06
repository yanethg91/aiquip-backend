import { AutoMap } from '@automapper/classes';
import { UpdateEquipmentInput } from 'src/ai-quip/equipment/dto/update-equipment.input';
import { CreateEquipmentStandardInput } from './create-equipment-standard.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentStandardInput extends PartialType(CreateEquipmentStandardInput) {
  @Field(() => String, { description: 'Id', nullable: true })
  @AutoMap()
  id: string;

  @Field(() => Number, {
    description: 'Código',
    nullable: false,
  })
  @AutoMap()
  code: number;

  @Field(() => String, {
    description: 'Descripción del equipo',
    nullable: false,
  })
  @AutoMap()
  operationDescription: string;

  @Field(() => UpdateEquipmentInput, {
    description: 'Equipos',
    nullable: false,
  })
  @AutoMap()
  equipments: UpdateEquipmentInput[];
}
