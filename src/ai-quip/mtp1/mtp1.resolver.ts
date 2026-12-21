import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp1Dto } from './dto/mtp1.dto';
import { CreateMtp1Input } from './dto/create-mtp1.input';
import { UpdateMtp1Input } from './dto/update-mtp1.input';
import { PaginationMtp1Dto } from './dto/pagination-mtp1.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp1Service } from './mtp1.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp1DtoPaginateOutDto } from './dto/mtp1dto-paginate-out.dto';

@Resolver(() => Mtp1Dto)
@UseGuards(PermissionsGuard)
export class Mtp1Resolver {
  constructor(private readonly service: Mtp1Service) {}

  @Mutation(() => Mtp1Dto)
  async createMtp1(@Args('input') input: CreateMtp1Input): Promise<Mtp1Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp1DtoPaginateOutDto)
  async mtp1Plans(
    @Args('args', { nullable: true }) args: PaginationMtp1Dto,
  ): Promise<Mtp1DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp1Dto());
  }

  @Query(() => Mtp1Dto, { nullable: true })
  async mtp1Plan(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp1Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp1Dto, { nullable: true })
  async mtp1BySiglaAndYear(
    @Args('sigla') sigla: string,
    @Args('planYear') planYear: string,
  ): Promise<Mtp1Dto | null> {
    return this.service.findBySiglaAndYear(sigla, planYear);
  }

  @Query(() => [Mtp1Dto])
  async mtp1BySigla(@Args('sigla') sigla: string): Promise<Mtp1Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Mutation(() => Mtp1Dto)
  async updateMtp1(@Args('input') input: UpdateMtp1Input): Promise<Mtp1Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp1(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
