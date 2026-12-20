import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class SalaryGroupDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('SalaryGroup id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único del grupo salarial' })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre del grupo salarial' })
  @AutoMap()
  name: string;

  @Field(() => Number, { description: 'Nivel jerárquico (1=básico)' })
  @AutoMap()
  level: number;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
