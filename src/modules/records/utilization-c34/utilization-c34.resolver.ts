import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UtilizationC34 } from './utilization-c34.entity';
import { FheEquipoRow } from './fhe.types';
import { UtilizationC34Service } from './utilization-c34.service';
import { CreateUtilizationC34Input, UpdateUtilizationC34Input } from './utilization-c34.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('UtilizationC34Page')
export class UtilizationC34Page {
  @Field(() => Int)
  count: number;

  @Field(() => [UtilizationC34], { nullable: 'items' })
  items: UtilizationC34[];
}

@Resolver(() => UtilizationC34)
export class UtilizationC34Resolver {
  constructor(private readonly service: UtilizationC34Service) {}

  @Query(() => UtilizationC34Page, { name: 'utilizationC34Records' })
  async utilizationC34Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-04/05: FHE del mes y acumulado del año por equipo (calculado). */
  @Query(() => [FheEquipoRow], { name: 'fheEquipos' })
  async fheEquipos(
    @Args('year', { type: () => String }) year: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.fheEquipos(year, month);
  }

  @Mutation(() => UtilizationC34, { name: 'createUtilizationC34' })
  async createUtilizationC34(@Args('input') input: CreateUtilizationC34Input) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => UtilizationC34, { name: 'updateUtilizationC34' })
  async updateUtilizationC34(@Args('input') input: UpdateUtilizationC34Input) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteUtilizationC34' })
  async deleteUtilizationC34(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
