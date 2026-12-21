import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Nt1Dto } from './dto/nt1.dto';
import { CreateNt1Input } from './dto/create-nt1.input';
import { UpdateNt1Input } from './dto/update-nt1.input';
import { PaginationNt1Dto } from './dto/pagination-nt1.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Nt1Service } from './nt1.service';
import { GqlAuthGuard } from '../../../config/guards/gql-auth.guard';
import { Nt1DtoPaginateOutDto } from './dto/nt1dto-paginate-out.dto';

@Resolver(() => Nt1Dto)
@UseGuards(GqlAuthGuard)
export class Nt1Resolver {
  constructor(private readonly service: Nt1Service) {}

  @Mutation(() => Nt1Dto)
  async createNt1(@Args('input') input: CreateNt1Input): Promise<Nt1Dto> {
    return this.service.create(input);
  }

  @Query(() => Nt1DtoPaginateOutDto)
  async nt1Receptions(
    @Args('args', { nullable: true }) args: PaginationNt1Dto,
  ): Promise<Nt1DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationNt1Dto());
  }

  @Query(() => Nt1Dto, { nullable: true })
  async nt1Reception(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Nt1Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Nt1Dto, { nullable: true })
  async nt1ByWorkOrderNumber(
    @Args('workOrderNumber') workOrderNumber: string,
  ): Promise<Nt1Dto | null> {
    return this.service.findByWorkOrderNumber(workOrderNumber);
  }

  @Query(() => [Nt1Dto])
  async nt1BySigla(@Args('sigla') sigla: string): Promise<Nt1Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Mutation(() => Nt1Dto)
  async updateNt1(@Args('input') input: UpdateNt1Input): Promise<Nt1Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteNt1(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
