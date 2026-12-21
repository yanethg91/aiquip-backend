import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Nt4Dto } from './dto/nt4.dto';
import { CreateNt4Input } from './dto/create-nt4.input';
import { UpdateNt4Input } from './dto/update-nt4.input';
import { PaginationNt4Dto } from './dto/pagination-nt4.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Nt4Service } from './nt4.service';
import { GqlAuthGuard } from '../../../config/guards/gql-auth.guard';
import { Nt4DtoPaginateOutDto } from './dto/nt4dto-paginate-out.dto';

@Resolver(() => Nt4Dto)
@UseGuards(GqlAuthGuard)
export class Nt4Resolver {
  constructor(private readonly service: Nt4Service) {}

  @Mutation(() => Nt4Dto)
  async createNt4(@Args('input') input: CreateNt4Input): Promise<Nt4Dto> {
    return this.service.create(input);
  }

  @Query(() => Nt4DtoPaginateOutDto)
  async nt4ProductionOrders(
    @Args('args', { nullable: true }) args: PaginationNt4Dto,
  ): Promise<Nt4DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationNt4Dto());
  }

  @Query(() => Nt4Dto, { nullable: true })
  async nt4ProductionOrder(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Nt4Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Nt4Dto, { nullable: true })
  async nt4ByWorkshopAndPeriod(
    @Args('workshop') workshop: string,
    @Args('period') period: string,
  ): Promise<Nt4Dto | null> {
    return this.service.findByWorkshopAndPeriod(workshop, period);
  }

  @Query(() => [Nt4Dto])
  async nt4ByWorkshop(@Args('workshop') workshop: string): Promise<Nt4Dto[]> {
    return this.service.findByWorkshop(workshop);
  }

  @Mutation(() => Nt4Dto)
  async updateNt4(@Args('input') input: UpdateNt4Input): Promise<Nt4Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteNt4(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
