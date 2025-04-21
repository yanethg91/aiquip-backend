import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';

@Resolver(() => WorkflowStatusTransition)
export class WorkflowStatusTransitionResolver {
  constructor(
    private readonly workflowStatusTransitionService: WorkflowStatusTransitionService,
  ) {}

  @Mutation(() => WorkflowStatusTransition)
  createWorkflowStatusTransition(
    @Args('createWorkflowStatusTransitionInput')
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ) {
    return this.workflowStatusTransitionService.create(
      createWorkflowStatusTransitionInput,
    );
  }

  @Query(() => [WorkflowStatusTransition], { name: 'workflowStatusTransition' })
  findAll() {
    return this.workflowStatusTransitionService.findAll();
  }

  @Query(() => WorkflowStatusTransition, { name: 'workflowStatusTransition' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.workflowStatusTransitionService.findOne(id);
  }

  @Mutation(() => WorkflowStatusTransition)
  updateWorkflowStatusTransition(
    @Args('updateWorkflowStatusTransitionInput')
    updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput,
  ) {
    return this.workflowStatusTransitionService.update(
      updateWorkflowStatusTransitionInput,
    );
  }

  @Mutation(() => WorkflowStatusTransition)
  removeWorkflowStatusTransition(
    @Args('id', { type: () => String }) id: string,
  ) {
    return this.workflowStatusTransitionService.remove(id);
  }
}
