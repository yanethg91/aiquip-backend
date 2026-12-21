import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp5Dto } from './dto/mtp5.dto';
import { CreateMtp5Input } from './dto/create-mtp5.input';
import { UpdateMtp5Input } from './dto/update-mtp5.input';
import { PaginationMtp5Dto } from './dto/pagination-mtp5.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp5Service } from './mtp5.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp5DtoPaginateOutDto } from './dto/mtp5dto-paginate-out.dto';

@Resolver(() => Mtp5Dto)
@UseGuards(PermissionsGuard)
export class Mtp5Resolver {
  constructor(private readonly service: Mtp5Service) {}

  @Mutation(() => Mtp5Dto)
  async createMtp5(@Args('input') input: CreateMtp5Input): Promise<Mtp5Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp5DtoPaginateOutDto)
  async mtp5Aggregates(
    @Args('args', { nullable: true }) args: PaginationMtp5Dto,
  ): Promise<Mtp5DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp5Dto());
  }

  @Query(() => Mtp5Dto, { nullable: true })
  async mtp5Aggregate(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp5Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp5Dto, { nullable: true })
  async mtp5BySigla(@Args('sigla') sigla: string): Promise<Mtp5Dto | null> {
    return this.service.findBySigla(sigla);
  }

  @Mutation(() => Mtp5Dto)
  async updateMtp5(@Args('input') input: UpdateMtp5Input): Promise<Mtp5Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp5(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
