import { Args, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp6Dto } from './dto/mtp6.dto';
import { CreateMtp6Input } from './dto/create-mtp6.input';
import { UpdateMtp6Input } from './dto/update-mtp6.input';
import { PaginationMtp6Dto } from './dto/pagination-mtp6.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp6CycleServiceDto } from './dto/mtp6-cycle-service.dto';
import { Mtp6Service } from './mtp6.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp6DtoPaginateOutDto } from './dto/mtp6dto-paginate-out.dto';

@Resolver(() => Mtp6Dto)
@UseGuards(PermissionsGuard)
export class Mtp6Resolver {
  constructor(private readonly service: Mtp6Service) {}

  @Mutation(() => Mtp6Dto)
  async createMtp6(@Args('input') input: CreateMtp6Input): Promise<Mtp6Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp6DtoPaginateOutDto)
  async mtp6Records(
    @Args('args', { nullable: true }) args: PaginationMtp6Dto,
  ): Promise<Mtp6DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp6Dto());
  }

  @Query(() => Mtp6Dto, { nullable: true })
  async mtp6Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp6Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp6Dto, { nullable: true })
  async mtp6BySiglaAndDate(
    @Args('sigla') sigla: string,
    @Args('date') date: Date,
  ): Promise<Mtp6Dto | null> {
    return this.service.findBySiglaAndDate(sigla, date);
  }

  @Query(() => Mtp6Dto, { nullable: true })
  async mtp6LatestBySigla(
    @Args('sigla') sigla: string,
  ): Promise<Mtp6Dto | null> {
    return this.service.findLatestBySigla(sigla);
  }

  @Query(() => [Mtp6Dto])
  async mtp6MonthlyBySigla(
    @Args('sigla') sigla: string,
    @Args('year') year: string,
    @Args('month', { type: () => Int }) month: number,
  ): Promise<Mtp6Dto[]> {
    return this.service.findMonthlyBySigla(sigla, year, month);
  }

  @Query(() => [Mtp6CycleServiceDto], { description: 'Cycle services for a sigla' })
  async mtp6CycleServices(
    @Args('sigla') sigla: string,
    @Args('year') year: string,
    @Args('semester') semester: '1' | '2',
  ): Promise<Mtp6CycleServiceDto[]> {
    const cycles = await this.service.getCycleServices(sigla, year, semester);
    return (cycles ?? []).map((c) => Mtp6CycleServiceDto.fromCycle(c));
  }

  @Mutation(() => Mtp6Dto)
  async updateMtp6(@Args('input') input: UpdateMtp6Input): Promise<Mtp6Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp6(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
