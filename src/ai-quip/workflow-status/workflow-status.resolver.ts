import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { WorkflowStatusService } from './workflow-status.service';
import { WorkflowStatus } from './entities/workflow-status.entity';
import { CreateWorkflowStatusInput } from './dto/create-workflow-status.input';
import { UpdateWorkflowStatusInput } from './dto/update-workflow-status.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { PaginationWorkflowStatusDto } from './dto/pagination-workflow-status.dto';

@Resolver(() => WorkflowStatus)
export class WorkflowStatusResolver {
  constructor(private readonly workflowStatusService: WorkflowStatusService) {}

  @Mutation(() => Boolean)
  createWorkflowStatus(
    @Args('createWorkflowStatusInput')
    createWorkflowStatusInput: CreateWorkflowStatusInput,
  ): Promise<boolean> {
    return this.workflowStatusService.create(createWorkflowStatusInput);
  }

  @Query(() => [WorkflowStatus], { name: 'findAllWorkflowStatus' })
  findAll(): Promise<WorkflowStatus[]> {
    return this.workflowStatusService.findAll();
  }

  @Query(() => PaginationWorkflowStatusDto, {
    name: 'findAllPaginatedWorkflowStatus',
  })
  async findAllPagination(@Args('paginationDto') pagination: PaginateDTO) {
    return await this.workflowStatusService.findAllPagination(pagination);
  }

  @Query(() => WorkflowStatus, { name: 'findOneWorkflowStatus' })
  findOne(
    @Args('id', { type: () => String }) id: string,
  ): Promise<WorkflowStatus> {
    return this.workflowStatusService.findOne(id);
  }

  @Query(() => WorkflowStatus, { name: 'findOneWorkflowStatusByTypeId' })
  findOneByTypeid(
    @Args('typeId', { type: () => Int }) typeId: number,
  ): Promise<WorkflowStatus> {
    return this.workflowStatusService.findOneByTypeId(typeId);
  }

  @Mutation(() => Boolean)
  updateWorkflowStatus(
    @Args('updateWorkflowStatusInput')
    updateWorkflowStatusInput: UpdateWorkflowStatusInput,
  ): Promise<boolean> {
    return this.workflowStatusService.update(updateWorkflowStatusInput);
  }

  @Mutation(() => Boolean)
  removeWorkflowStatus(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<boolean> {
    return this.workflowStatusService.remove(ids);
  }
}
