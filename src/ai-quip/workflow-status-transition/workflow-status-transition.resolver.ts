import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';
import { ISelect, PaginateDTO } from '@ai-package/nest-common';
import { PaginationWorkflowStatusTransitionDto } from './dto/pagination-workflow-status-transition.dto';
import { CreateWorkflowStatusTransitionDto } from './dto/create-workflow-status-transition.dto';

@Resolver(() => WorkflowStatusTransition)
export class WorkflowStatusTransitionResolver {
  constructor(
    private readonly workflowStatusTransitionService: WorkflowStatusTransitionService,
  ) {}

  @Mutation(() => Boolean, {
    name: 'createWorkflowStatusTransition',
  })
  createWorkflowStatusTransition(
    @Args('createWorkflowStatusTransitionInput')
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ): Promise<boolean> {
    return this.workflowStatusTransitionService.create(
      createWorkflowStatusTransitionInput,
    );
  }

  @Mutation(() => CreateWorkflowStatusTransitionDto, {
    name: 'createWFSTransition',
  })
  create(
    @Args('createWorkflowStatusTransitionInput')
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ): Promise<CreateWorkflowStatusTransitionDto> {
    return this.workflowStatusTransitionService.createWorkflowStatusTransition(
      createWorkflowStatusTransitionInput,
    );
  }

  @Query(() => [WorkflowStatusTransition], {
    name: 'findAllWorkflowStatusTransitions',
  })
  findAll() {
    return this.workflowStatusTransitionService.findAll();
  }

  @Query(() => PaginationWorkflowStatusTransitionDto, {
    name: 'findAllPaginatedWorkflowStatusTransitions',
  })
  findAllPagination(@Args('paginationDto') pagination: PaginateDTO) {
    const select: ISelect[] = [
      {
        key: 'workflowStatusTransition.initialWorkflowStatus',
        alias: 'initialWorkflowStatus',
      },
      {
        key: 'workflowStatusTransition.finalWorkflowStatus',
        alias: 'finalWorkflowStatus',
      },
      {
        key: 'workflowStatusTransition.techLowTypes',
        alias: 'techLowTypes',
      },
      {
        key: 'workflowStatusTransition.legalPersons',
        alias: 'legalPersons',
      },
    ];
    pagination.select = select;
    return this.workflowStatusTransitionService.findAllPagination(pagination);
  }

  @Query(() => WorkflowStatusTransition, {
    name: 'findOneWorkflowStatusTransition',
  })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.workflowStatusTransitionService.findOne(id);
  }

  @Mutation(() => Boolean, { name: 'updateWorkflowStatusTransition' })
  updateWorkflowStatusTransition(
    @Args('updateWorkflowStatusTransitionInput')
    updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput,
  ) {
    return this.workflowStatusTransitionService.update(
      updateWorkflowStatusTransitionInput,
    );
  }

  @Mutation(() => Boolean, { name: 'deleteWorkflowStatusTransitions' })
  removeWorkflowStatusTransition(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<boolean> {
    return this.workflowStatusTransitionService.remove(ids);
  }
}
