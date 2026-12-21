import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { BalanceModel1Dto } from './dto/balance-model1.dto';
import { CreateBalanceModel1Input } from './dto/create-balance-model1.input';
import { UpdateBalanceModel1Input } from './dto/update-balance-model1.input';
import { PaginationBalanceModel1Dto } from './dto/pagination-balance-model1.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { BalanceModel1Service } from './balance-model1.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { BalanceModel1DtoPaginateOutDto } from './dto/balancemodel1dto-paginate-out.dto';

@Resolver(() => BalanceModel1Dto)
@UseGuards(PermissionsGuard)
export class BalanceModel1Resolver {
  constructor(private readonly service: BalanceModel1Service) {}

  @Mutation(() => BalanceModel1Dto)
  async createBalanceModel1(
    @Args('input') input: CreateBalanceModel1Input,
  ): Promise<BalanceModel1Dto> {
    return this.service.create(input);
  }

  @Query(() => BalanceModel1DtoPaginateOutDto)
  async balanceModel1Records(
    @Args('args', { nullable: true }) args: PaginationBalanceModel1Dto,
  ): Promise<BalanceModel1DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationBalanceModel1Dto());
  }

  @Query(() => BalanceModel1Dto, { nullable: true })
  async balanceModel1Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<BalanceModel1Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [BalanceModel1Dto])
  async balanceModel1ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
    @Args('periodType') periodType: 'BASE' | 'PLAN',
  ): Promise<BalanceModel1Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year, periodType);
  }

  @Mutation(() => [BalanceModel1Dto])
  async generateBaseModel1(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<BalanceModel1Dto[]> {
    return this.service.generateBaseModel1(entityCode, year);
  }

  @Mutation(() => BalanceModel1Dto)
  async calculateActivePark(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
    @Args('periodType') periodType: 'BASE' | 'PLAN',
  ): Promise<BalanceModel1Dto> {
    await this.service.calculateActivePark(entityCode, year, periodType);
    const records = await this.service.findByEntityAndYear(
      entityCode,
      year,
      periodType,
    );
    return records[0] || null;
  }

  @Mutation(() => BalanceModel1Dto)
  async calculateInventoryValue(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
    @Args('periodType') periodType: 'BASE' | 'PLAN',
  ): Promise<BalanceModel1Dto> {
    await this.service.calculateInventoryValue(entityCode, year, periodType);
    const records = await this.service.findByEntityAndYear(
      entityCode,
      year,
      periodType,
    );
    return records[0] || null;
  }

  @Mutation(() => BalanceModel1Dto)
  async freezeBalanceModel1(
    @Args('id', { type: () => ID }) id: string,
    @Args('certifiedBy') certifiedBy: string,
  ): Promise<BalanceModel1Dto> {
    return this.service.freeze(id, certifiedBy);
  }

  @Mutation(() => BalanceModel1Dto)
  async updateBalanceModel1(
    @Args('input') input: UpdateBalanceModel1Input,
  ): Promise<BalanceModel1Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteBalanceModel1(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
