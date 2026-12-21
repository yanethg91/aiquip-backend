import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Nt2Dto } from './dto/nt2.dto';
import { CreateNt2Input } from './dto/create-nt2.input';
import { UpdateNt2Input } from './dto/update-nt2.input';
import { PaginationNt2Dto } from './dto/pagination-nt2.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Nt2Service } from './nt2.service';
import { GqlAuthGuard } from '../../../config/guards/gql-auth.guard';
import { Nt2DtoPaginateOutDto } from './dto/nt2dto-paginate-out.dto';

@Resolver(() => Nt2Dto)
@UseGuards(GqlAuthGuard)
export class Nt2Resolver {
  constructor(private readonly service: Nt2Service) {}

  @Mutation(() => Nt2Dto)
  async createNt2(@Args('input') input: CreateNt2Input): Promise<Nt2Dto> {
    return this.service.create(input);
  }

  @Query(() => Nt2DtoPaginateOutDto)
  async nt2WorkOrders(
    @Args('args', { nullable: true }) args: PaginationNt2Dto,
  ): Promise<Nt2DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationNt2Dto());
  }

  @Query(() => Nt2Dto, { nullable: true })
  async nt2WorkOrder(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Nt2Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Nt2Dto, { nullable: true })
  async nt2ByWorkOrderNumber(
    @Args('workOrderNumber') workOrderNumber: string,
  ): Promise<Nt2Dto | null> {
    return this.service.findByWorkOrderNumber(workOrderNumber);
  }

  @Query(() => [Nt2Dto])
  async nt2BySigla(@Args('sigla') sigla: string): Promise<Nt2Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => [Nt2Dto])
  async nt2ByWorkshop(@Args('workshop') workshop: string): Promise<Nt2Dto[]> {
    return this.service.findByWorkshop(workshop);
  }

  @Mutation(() => Nt2Dto)
  async calculateNt2Costs(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Nt2Dto> {
    return this.service.calculateCosts(id);
  }

  @Mutation(() => Nt2Dto)
  async updateNt2(@Args('input') input: UpdateNt2Input): Promise<Nt2Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteNt2(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
