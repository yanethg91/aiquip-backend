import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { EquipmentEngineDto } from '../../../ai-quip/equipment-content/equipment-engine/dto/equipment-engine.dto';

@ObjectType()
export class EngineTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EngineType id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del motor.',
  })
  @AutoMap()
  name?: string;

  @Field({
    description: 'Iniciales del motor.',
  })
  @AutoMap()
  initials: string;

  @Field(() => [EquipmentEngineDto], { description: 'Motores asociados' })
  @AutoMap()
  engines: EquipmentEngineDto[];
}
