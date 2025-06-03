import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { WorkflowStatusRules } from '../../../config/rules/workflow-status.rules';
import { AutoMap } from '@automapper/classes';

@InputType()
export class CreateWorkflowStatusInput {
  @Field(() => String, {
    description: 'Nombre del estado de flujo de trabajo',
    nullable: WorkflowStatusRules.nameNull,
  })
  @AutoMap()
  @MaxLength(WorkflowStatusRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @AutoMap()
  @Field(() => Int, { nullable: true })
  typeId?: number;
}
