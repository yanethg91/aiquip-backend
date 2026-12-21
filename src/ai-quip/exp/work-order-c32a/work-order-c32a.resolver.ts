import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { WorkOrderC32ADto } from './dto/work-order-c32a.dto';
import { CreateWorkOrderC32AInput } from './dto/create-work-order-c32a.input';
import { UpdateWorkOrderC32AInput } from './dto/update-work-order-c32a.input';
import { PaginationWorkOrderC32ADto } from './dto/pagination-work-order-c32a.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { WorkOrderC32AService } from './work-order-c32a.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { WorkOrderC32ADtoPaginateOutDto } from './dto/workorderc32adto-paginate-out.dto';

@Resolver(() => WorkOrderC32ADto)
@UseGuards(PermissionsGuard)
export class WorkOrderC32AResolver {
  constructor(private readonly service: WorkOrderC32AService) {}

  @Mutation(() => WorkOrderC32ADto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_create')
  async createWorkOrderC32A(
    @Args('input') input: CreateWorkOrderC32AInput,
  ): Promise<WorkOrderC32ADto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_list')
  async workOrderC32ARecords(
    @Args('args', { nullable: true })
    args: PaginationWorkOrderC32ADto,
  ): Promise<WorkOrderC32ADtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationWorkOrderC32ADto());
  }

  @Query(() => WorkOrderC32ADto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_list')
  async workOrderC32ARecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<WorkOrderC32ADto | null> {
    return this.service.findById(id);
  }

  @Query(() => [WorkOrderC32ADto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_list')
  async workOrderC32AByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<WorkOrderC32ADto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => WorkOrderC32ADto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_update')
  async updateWorkOrderC32A(
    @Args('input') input: UpdateWorkOrderC32AInput,
  ): Promise<WorkOrderC32ADto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('work_order_c32a_delete')
  async deleteWorkOrderC32A(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
