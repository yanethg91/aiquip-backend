/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';
import { ISelect, PaginateDTO } from '@ai-package/nest-common';
import { PaginationWorkflowStatusTransitionDto } from './dto/pagination-workflow-status-transition.dto';
import { CreateWorkflowStatusTransitionDto } from './dto/create-workflow-status-transition.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => WorkflowStatusTransition)
export class WorkflowStatusTransitionResolver {
  constructor(
    private readonly workflowStatusTransitionService: WorkflowStatusTransitionService,
  ) {}

  @Mutation(() => Boolean, {
    name: 'createWorkflowStatusTransition',
  })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_create')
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
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_create')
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
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_list')
  findAll() {
    return this.workflowStatusTransitionService.findAll();
  }

  @Query(() => PaginationWorkflowStatusTransitionDto, {
    name: 'findAllPaginatedWorkflowStatusTransitions',
  })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_list')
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
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_one')
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.workflowStatusTransitionService.findOne(id);
  }

  @Mutation(() => Boolean, { name: 'updateWorkflowStatusTransition' })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_update')
  updateWorkflowStatusTransition(
    @Args('updateWorkflowStatusTransitionInput')
    updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput,
  ) {
    return this.workflowStatusTransitionService.update(
      updateWorkflowStatusTransitionInput,
    );
  }

  @Mutation(() => Boolean, { name: 'deleteWorkflowStatusTransitions' })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_transition_delete')
  removeWorkflowStatusTransition(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<boolean> {
    return this.workflowStatusTransitionService.remove(ids);
  }
}
