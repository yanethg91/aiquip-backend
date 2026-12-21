import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp9Dto } from './dto/mtp9.dto';
import { CreateMtp9Input } from './dto/create-mtp9.input';
import { UpdateMtp9Input } from './dto/update-mtp9.input';
import { PaginationMtp9Dto } from './dto/pagination-mtp9.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp9Service } from './mtp9.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp9DtoPaginateOutDto } from './dto/mtp9dto-paginate-out.dto';

@Resolver(() => Mtp9Dto)
@UseGuards(PermissionsGuard)
export class Mtp9Resolver {
  constructor(private readonly service: Mtp9Service) {}

  @Mutation(() => Mtp9Dto)
  async createMtp9(@Args('input') input: CreateMtp9Input): Promise<Mtp9Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp9DtoPaginateOutDto)
  async mtp9Reports(
    @Args('args', { nullable: true }) args: PaginationMtp9Dto,
  ): Promise<Mtp9DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp9Dto());
  }

  @Query(() => Mtp9Dto, { nullable: true })
  async mtp9Report(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp9Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp9Dto, { nullable: true })
  async mtp9ByBrandModelAndService(
    @Args('brandModel') brandModel: string,
    @Args('serviceType') serviceType: string,
    @Args('year') year: string,
    @Args('month') month: string,
  ): Promise<Mtp9Dto | null> {
    return this.service.findByBrandModelAndService(
      brandModel,
      serviceType,
      year,
      month,
    );
  }

  @Mutation(() => [Mtp9Dto])
  async consolidateMtp9MonthlyReport(
    @Args('year') year: string,
    @Args('month') month: string,
  ): Promise<Mtp9Dto[]> {
    return this.service.consolidateMonthlyReport(year, month);
  }

  @Mutation(() => Mtp9Dto)
  async updateMtp9(@Args('input') input: UpdateMtp9Input): Promise<Mtp9Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp9(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
