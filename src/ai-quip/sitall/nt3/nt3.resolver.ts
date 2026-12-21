import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Nt3Dto } from './dto/nt3.dto';
import { CreateNt3Input } from './dto/create-nt3.input';
import { UpdateNt3Input } from './dto/update-nt3.input';
import { PaginationNt3Dto } from './dto/pagination-nt3.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Nt3Service } from './nt3.service';
import { GqlAuthGuard } from '../../../config/guards/gql-auth.guard';
import { Nt3DtoPaginateOutDto } from './dto/nt3dto-paginate-out.dto';

@Resolver(() => Nt3Dto)
@UseGuards(GqlAuthGuard)
export class Nt3Resolver {
  constructor(private readonly service: Nt3Service) {}

  @Mutation(() => Nt3Dto)
  async createNt3(@Args('input') input: CreateNt3Input): Promise<Nt3Dto> {
    return this.service.create(input);
  }

  @Query(() => Nt3DtoPaginateOutDto)
  async nt3Registers(
    @Args('args', { nullable: true }) args: PaginationNt3Dto,
  ): Promise<Nt3DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationNt3Dto());
  }

  @Query(() => Nt3Dto, { nullable: true })
  async nt3Register(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Nt3Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Nt3Dto, { nullable: true })
  async nt3ByWorkOrderNumber(
    @Args('workOrderNumber') workOrderNumber: string,
  ): Promise<Nt3Dto | null> {
    return this.service.findByWorkOrderNumber(workOrderNumber);
  }

  @Query(() => [Nt3Dto])
  async nt3ByWorkshop(@Args('workshop') workshop: string): Promise<Nt3Dto[]> {
    return this.service.findByWorkshop(workshop);
  }

  @Mutation(() => Nt3Dto)
  async updateNt3(@Args('input') input: UpdateNt3Input): Promise<Nt3Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteNt3(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
