import { Field, Int, ObjectType } from "@nestjs/graphql";
import { WorkflowStatusTransition } from "../entities/workflow-status-transition.entity";

@ObjectType()
export class PaginationWorkflowStatusTransitionDto {
    @Field(() => Int)
    count: number;

    @Field(() => [WorkflowStatusTransition])
    items: WorkflowStatusTransition[];
}