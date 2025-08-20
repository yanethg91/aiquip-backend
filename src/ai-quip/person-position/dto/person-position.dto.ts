import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { RequestsForTechnicalDowngradesDto } from '../../requests-for-technical-downgrades/dto/requests-for-technical-downgrades.dto';
import { LegalPersonPersonPositionDto } from 'src/ai-quip/legal-person/dto/legal-person-person-position.dto';

@ObjectType()
export class PersonPositionDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PersonPosition id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la persona.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
  })
  @AutoMap()
  position?: string;

  @Field(() => LegalPersonPersonPositionDto, { nullable: true })
  legalPerson?: LegalPersonPersonPositionDto;

  //Request For Technical Downgrades Relations
  //MadeBy
  @Field(() => [RequestsForTechnicalDowngradesDto], {
    description: 'Relación de confección.',
    nullable: true,
  })
  requestForTechnicalDowngradeMadeBy: RequestsForTechnicalDowngradesDto[];

  //ApprovedBy
  @Field(() => [RequestsForTechnicalDowngradesDto], {
    description: 'Relación de aprobación.',
    nullable: true,
  })
  requestForTechnicalDowngradeApprovedBy: RequestsForTechnicalDowngradesDto[];
}
