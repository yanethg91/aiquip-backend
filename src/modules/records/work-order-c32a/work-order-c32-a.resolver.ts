import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { WorkOrderC32A } from './work-order-c32-a.entity';
import { WorkOrderC32AService } from './work-order-c32-a.service';
import { WorkOrderTiemposCostosResumenDTO, ProduccionPorObraDTO } from './work-order-c32-a.service';
import { CreateWorkOrderC32AInput, UpdateWorkOrderC32AInput } from './work-order-c32-a.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('WorkOrderC32APage')
export class WorkOrderC32APage {
  @Field(() => Int)
  count: number;

  @Field(() => [WorkOrderC32A], { nullable: 'items' })
  items: WorkOrderC32A[];
}

@Resolver(() => WorkOrderC32A)
export class WorkOrderC32AResolver {
  constructor(private readonly service: WorkOrderC32AService) {}

  @Query(() => WorkOrderC32APage, { name: 'workOrderC32ARecords' })
  async workOrderC32ARecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-REP-10/11 + RF-EXP-06: tiempos, jornada >= 8h y costos de las OT. */
  @Query(() => WorkOrderTiemposCostosResumenDTO, { name: 'workOrderTiemposCostos' })
  async workOrderTiemposCostos(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.resumenTiemposCostos(year, month);
  }

  /** RF-EXP-13: producción C-32A compatibilizada con obras. */
  @Query(() => [ProduccionPorObraDTO], { name: 'produccionC32APorObra', nullable: 'items' })
  async produccionC32APorObra(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.produccionPorObra(year, month);
  }

  @Mutation(() => WorkOrderC32A, { name: 'createWorkOrderC32A' })
  async createWorkOrderC32A(@Args('input') input: CreateWorkOrderC32AInput) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => WorkOrderC32A, { name: 'updateWorkOrderC32A' })
  async updateWorkOrderC32A(@Args('input') input: UpdateWorkOrderC32AInput) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteWorkOrderC32A' })
  async deleteWorkOrderC32A(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
