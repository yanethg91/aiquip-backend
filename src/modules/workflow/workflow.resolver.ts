import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { WorkflowStatus } from './workflow-status/workflow-status.entity';
import { TechLowType } from './tech-low-type/tech-low-type.entity';
import { TransferDowngradeType } from './transfer-downgrade-type/transfer-downgrade-type.entity';
import { RequestForDowngradeState } from './request-downgrade-state/request-downgrade-state.entity';
import { WorkflowStatusTransition, CreateWfsTransitionResult } from './workflow-status-transition/workflow-status-transition.entity';
import { WorkflowService } from './workflow-status-transition/workflow.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';

@ObjectType('WorkflowStatusPage')
export class WorkflowStatusPage {
  @Field(() => Int)
  count: number;

  @Field(() => [WorkflowStatus], { nullable: 'items' })
  items: WorkflowStatus[];
}

@ObjectType('TechLowTypePage')
export class TechLowTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TechLowType], { nullable: 'items' })
  items: TechLowType[];
}

@ObjectType('TransferDowngradeTypePage')
export class TransferDowngradeTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TransferDowngradeType], { nullable: 'items' })
  items: TransferDowngradeType[];
}

@ObjectType('RequestForDowngradeStatePage')
export class RequestForDowngradeStatePage {
  @Field(() => Int)
  count: number;

  @Field(() => [RequestForDowngradeState], { nullable: 'items' })
  items: RequestForDowngradeState[];
}

@ObjectType('WorkflowStatusTransitionPage')
export class WorkflowStatusTransitionPage {
  @Field(() => Int)
  count: number;

  @Field(() => [WorkflowStatusTransition], { nullable: 'items' })
  items: WorkflowStatusTransition[];
}

@InputType()
export class CreateWorkflowStatusInput {
  @Field(() => String)
  name: string;

  @Field(() => Int)
  typeId: number;
}

@InputType()
export class UpdateWorkflowStatusInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => Int, { nullable: true })
  typeId?: number;
}

@InputType()
export class CreateWorkflowStatusTransitionInput {
  @Field(() => Boolean, { nullable: true })
  techDischarge?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfExtStructure?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfAnotherOsde?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfStructureSameOsde?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfUebSameStructure?: boolean;

  @Field(() => String, { nullable: true })
  initialWorkflowStatus?: string;

  @Field(() => String, { nullable: true })
  finalWorkflowStatus?: string;

  @Field(() => [String], { nullable: 'itemsAndList' })
  techLowTypes?: string[];

  @Field(() => [String], { nullable: 'itemsAndList' })
  legalPersons?: string[];
}

@InputType()
export class UpdateWorkflowStatusTransitionInput {
  @Field(() => ID)
  id: string;

  @Field(() => Boolean, { nullable: true })
  techDischarge?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfExtStructure?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfAnotherOsde?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfStructureSameOsde?: boolean;

  @Field(() => Boolean, { nullable: true })
  transfUebSameStructure?: boolean;

  @Field(() => String, { nullable: true })
  initialWorkflowStatus?: string;

  @Field(() => String, { nullable: true })
  finalWorkflowStatus?: string;
}

@Resolver(() => WorkflowStatusTransition)
export class WorkflowResolver {
  constructor(private readonly workflowService: WorkflowService) {}

  // ============ WorkflowStatus ============
  @Query(() => WorkflowStatusPage, { name: 'findAllPaginatedWorkflowStatus' })
  async findAllPaginatedWorkflowStatus(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.workflowService.statusesPaginated(paginationDto);
  }

  @Query(() => WorkflowStatus, { name: 'findOneWorkflowStatusByTypeId', nullable: true })
  async findOneWorkflowStatusByTypeId(@Args('typeId', { type: () => Int }) typeId: number) {
    return this.workflowService.findOneWorkflowStatusByTypeId(typeId);
  }

  @Mutation(() => Boolean, { name: 'createWorkflowStatus' })
  async createWorkflowStatus(@Args('createWorkflowStatusInput') createWorkflowStatusInput: CreateWorkflowStatusInput) {
    await this.workflowService.createStatus(createWorkflowStatusInput);
    return true;
  }

  @Mutation(() => Boolean, { name: 'updateWorkflowStatus' })
  async updateWorkflowStatus(@Args('updateWorkflowStatusInput') updateWorkflowStatusInput: UpdateWorkflowStatusInput) {
    await this.workflowService.updateStatus(updateWorkflowStatusInput);
    return true;
  }

  @Mutation(() => Boolean, { name: 'removeWorkflowStatus' })
  async removeWorkflowStatus(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.workflowService.removeStatuses(ids ?? []);
  }

  // ============ TechLowType ============
  @Query(() => TechLowTypePage, { name: 'findAllPaginatedTechLowTypes' })
  async findAllPaginatedTechLowTypes(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.workflowService.techLowTypesPaginated(paginationDto);
  }

  @Query(() => [TechLowType], { name: 'findAllTechLowType', nullable: 'itemsAndList' })
  async findAllTechLowType() {
    return this.workflowService.findAllTechLowType();
  }

  @Query(() => TechLowType, { name: 'findOneTechLowTypeByTypeId', nullable: true })
  async findOneTechLowTypeByTypeId(@Args('typeId', { type: () => Int }) typeId: number) {
    return this.workflowService.findOneTechLowTypeByTypeId(typeId);
  }

  // ============ TransferDowngradeType ============
  @Query(() => TransferDowngradeTypePage, { name: 'getTransferDowngradeType' })
  async getTransferDowngradeType(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.workflowService.transferTypesPaginated(paginationDto);
  }

  @Query(() => TransferDowngradeType, { name: 'findTransferDowngradeTypeById', nullable: true })
  async findTransferDowngradeTypeById(@Args('id') id: string) {
    return this.workflowService.findTransferDowngradeTypeById(id);
  }

  @Query(() => TransferDowngradeType, { name: 'findTransferDowngradeTypeByName', nullable: true })
  async findTransferDowngradeTypeByName(@Args('name') name: string) {
    return this.workflowService.findTransferDowngradeTypeByName(name);
  }

  // ============ RequestForDowngradeState ============
  @Query(() => RequestForDowngradeStatePage, { name: 'getRequestForDowngradeState' })
  async getRequestForDowngradeState(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.workflowService.statesPaginated(paginationDto);
  }

  @Query(() => RequestForDowngradeState, { name: 'findRequestForDowngradeStateById', nullable: true })
  async findRequestForDowngradeStateById(@Args('id') id: string) {
    return this.workflowService.findRequestForDowngradeStateById(id);
  }

  @Query(() => RequestForDowngradeState, { name: 'findOneByTechLowName', nullable: true })
  async findOneByTechLowName(@Args('name') name: string) {
    return this.workflowService.findOneByTechLowName(name);
  }

  // ============ WorkflowStatusTransition ============
  @Query(() => WorkflowStatusTransitionPage, { name: 'findAllPaginatedWorkflowStatusTransitions' })
  async findAllPaginatedWorkflowStatusTransitions(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.workflowService.transitionsPaginated(paginationDto);
  }

  @Mutation(() => CreateWfsTransitionResult, { name: 'createWFSTransition' })
  async createWFSTransition(@Args('createWorkflowStatusTransitionInput') input: CreateWorkflowStatusTransitionInput) {
    return this.workflowService.createWfsTransition(input as any);
  }

  @Mutation(() => WorkflowStatusTransition, { name: 'createWorkflowStatusTransition', nullable: true })
  async createWorkflowStatusTransition(@Args('createWorkflowStatusTransitionInput') input: CreateWorkflowStatusTransitionInput) {
    const result = await this.workflowService.createWfsTransition(input as any);
    return result.createdCount ? null : null;
  }

  @Mutation(() => WorkflowStatusTransition, { name: 'updateWorkflowStatusTransition', nullable: true })
  async updateWorkflowStatusTransition(@Args('updateWorkflowStatusTransitionInput') input: UpdateWorkflowStatusTransitionInput) {
    return this.workflowService.updateTransition(input as any);
  }

  @Mutation(() => Boolean, { name: 'deleteWorkflowStatusTransitions' })
  async deleteWorkflowStatusTransitions(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.workflowService.deleteTransitions(ids ?? []);
  }
}
