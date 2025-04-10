import { Field, ObjectType } from '@nestjs/graphql';
import { WorkflowStatus } from '../entities/workflow-status.entity';

@ObjectType()
export class PaginationWorkflowStatusDto {
  @Field()
  count: number;

  @Field(() => [WorkflowStatus])
  items: WorkflowStatus[];
}
