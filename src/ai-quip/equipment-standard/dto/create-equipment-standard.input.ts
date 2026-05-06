import { AutoMap } from '@automapper/classes';
import { InputType, Int, Field } from '@nestjs/graphql';
import { UpdateEquipmentInput } from 'src/ai-quip/equipment/dto/update-equipment.input';

@InputType()
export class CreateEquipmentStandardInput {
  @Field(() => String, { description: 'Id', nullable: true })
  @AutoMap()
  id?: string;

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
