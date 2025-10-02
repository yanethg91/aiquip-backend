/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { WorkflowStatusService } from './workflow-status.service';
import { WorkflowStatus } from './entities/workflow-status.entity';
import { CreateWorkflowStatusInput } from './dto/create-workflow-status.input';
import { UpdateWorkflowStatusInput } from './dto/update-workflow-status.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { PaginationWorkflowStatusDto } from './dto/pagination-workflow-status.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => WorkflowStatus)
export class WorkflowStatusResolver {
  constructor(private readonly workflowStatusService: WorkflowStatusService) {}

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_create')
  createWorkflowStatus(
    @Args('createWorkflowStatusInput')
    createWorkflowStatusInput: CreateWorkflowStatusInput,
  ): Promise<boolean> {
    return this.workflowStatusService.create(createWorkflowStatusInput);
  }

  @Query(() => [WorkflowStatus], { name: 'findAllWorkflowStatus' })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_create')
  findAll(): Promise<WorkflowStatus[]> {
    return this.workflowStatusService.findAll();
  }

  @Query(() => PaginationWorkflowStatusDto, {
    name: 'findAllPaginatedWorkflowStatus',
  })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_list')
  async findAllPagination(@Args('paginationDto') pagination: PaginateDTO) {
    return await this.workflowStatusService.findAllPagination(pagination);
  }

  @Query(() => WorkflowStatus, { name: 'findOneWorkflowStatus' })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_one')
  findOne(
    @Args('id', { type: () => String }) id: string,
  ): Promise<WorkflowStatus> {
    return this.workflowStatusService.findOne(id);
  }

  @Query(() => WorkflowStatus, { name: 'findOneWorkflowStatusByTypeId' })
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_one')
  findOneByTypeid(
    @Args('typeId', { type: () => Int }) typeId: number,
  ): Promise<WorkflowStatus> {
    return this.workflowStatusService.findOneByTypeId(typeId);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_update')
  updateWorkflowStatus(
    @Args('updateWorkflowStatusInput')
    updateWorkflowStatusInput: UpdateWorkflowStatusInput,
  ): Promise<boolean> {
    return this.workflowStatusService.update(updateWorkflowStatusInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('workflow_status_delete')
  removeWorkflowStatus(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<boolean> {
    return this.workflowStatusService.remove(ids);
  }
}
