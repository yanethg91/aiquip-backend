import { CreateWorkflowStatusInput } from './create-workflow-status.input';
import { InputType, Field, PartialType, Int } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { WorkflowStatusRules } from '../../../config/rules/workflow-status.rules';

@InputType()
export class UpdateWorkflowStatusInput extends PartialType(
  CreateWorkflowStatusInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TechnicalState id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del estado técnico',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(WorkflowStatusRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;

  @AutoMap()
  @Field(() => Int, { nullable: true })
  typeId?: number;
}
