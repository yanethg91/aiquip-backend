import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { EquipmentDto } from '../../equipment/dto/equipment.dto';
import { LegalPersonDto } from './legal-person.dto';
import { ProvinceDto } from '../../province/dto/province.dto';
import { WorkflowStatusDto } from '../../workflow-status/dto/workflow-status.dto';
import { TechnicalStateDto } from 'src/ai-quip/technical-state/dto/technical-states.dto';

@ObjectType()
export class LegalPersonRequestsDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPerson id'),
  })
  @AutoMap()
  id: string;

  @Field(() => LegalPersonDto)
  issuingLegalPerson: LegalPersonDto;

  @Field(() => EquipmentDto, {
    description: 'Datos del equipo',
    nullable: true,
  })
  @AutoMap()
  equipment: EquipmentDto | null;

  @Field(() => ProvinceDto, { nullable: true })
  province?: ProvinceDto;

  @Field(() => String)
  requestDate: string;

  @Field(() => WorkflowStatusDto, { nullable: true })
  state?: WorkflowStatusDto;
}
