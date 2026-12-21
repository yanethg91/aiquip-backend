import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp11Dto } from './dto/mtp11.dto';
import { CreateMtp11Input } from './dto/create-mtp11.input';
import { UpdateMtp11Input } from './dto/update-mtp11.input';
import { PaginationMtp11Dto } from './dto/pagination-mtp11.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp11Service } from './mtp11.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp11DtoPaginateOutDto } from './dto/mtp11dto-paginate-out.dto';

@Resolver(() => Mtp11Dto)
@UseGuards(PermissionsGuard)
export class Mtp11Resolver {
  constructor(private readonly service: Mtp11Service) {}

  @Mutation(() => Mtp11Dto)
  async createMtp11(@Args('input') input: CreateMtp11Input): Promise<Mtp11Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp11DtoPaginateOutDto)
  async mtp11Logbook(
    @Args('args', { nullable: true }) args: PaginationMtp11Dto,
  ): Promise<Mtp11DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp11Dto());
  }

  @Query(() => Mtp11Dto, { nullable: true })
  async mtp11Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp11Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp11Dto, { nullable: true })
  async mtp11BySiglaAndDate(
    @Args('sigla') sigla: string,
    @Args('date') date: Date,
  ): Promise<Mtp11Dto | null> {
    return this.service.findBySiglaAndDate(sigla, date);
  }

  @Query(() => [Mtp11Dto])
  async mtp11MonthlyBySigla(
    @Args('sigla') sigla: string,
    @Args('year') year: string,
    @Args('month', { type: () => Int }) month: number,
  ): Promise<Mtp11Dto[]> {
    return this.service.findMonthlyBySigla(sigla, year, month);
  }

  @Query(() => Int)
  async mtp11MonthlyTotal(
    @Args('sigla') sigla: string,
    @Args('year') year: string,
    @Args('month', { type: () => Int }) month: number,
  ): Promise<number> {
    return this.service.getMonthlyTotal(sigla, year, month);
  }

  @Mutation(() => Mtp11Dto)
  async updateMtp11(@Args('input') input: UpdateMtp11Input): Promise<Mtp11Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp11(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
