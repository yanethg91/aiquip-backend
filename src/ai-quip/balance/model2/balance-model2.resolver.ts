import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { BalanceModel2Dto } from './dto/balance-model2.dto';
import { CreateBalanceModel2Input } from './dto/create-balance-model2.input';
import { UpdateBalanceModel2Input } from './dto/update-balance-model2.input';
import { PaginationBalanceModel2Dto } from './dto/pagination-balance-model2.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { BalanceModel2Service } from './balance-model2.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { BalanceModel2DtoPaginateOutDto } from './dto/balancemodel2dto-paginate-out.dto';

@Resolver(() => BalanceModel2Dto)
@UseGuards(PermissionsGuard)
export class BalanceModel2Resolver {
  constructor(private readonly service: BalanceModel2Service) {}

  @Mutation(() => BalanceModel2Dto)
  async createBalanceModel2(
    @Args('input') input: CreateBalanceModel2Input,
  ): Promise<BalanceModel2Dto> {
    return this.service.create(input);
  }

  @Query(() => BalanceModel2DtoPaginateOutDto)
  async balanceModel2Records(
    @Args('args', { nullable: true }) args: PaginationBalanceModel2Dto,
  ): Promise<BalanceModel2DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationBalanceModel2Dto());
  }

  @Query(() => BalanceModel2Dto, { nullable: true })
  async balanceModel2Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<BalanceModel2Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => BalanceModel2Dto, { nullable: true })
  async balanceModel2ByEntityYearColumnType(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
    @Args('columnType') columnType: 'PREVIOUS' | 'BASE' | 'PLAN',
  ): Promise<BalanceModel2Dto | null> {
    return this.service.findByEntityYearColumnType(
      entityCode,
      year,
      columnType,
    );
  }

  @Query(() => [BalanceModel2Dto])
  async balanceModel2ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<BalanceModel2Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => BalanceModel2Dto)
  async calculateDiffAndRatio(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<BalanceModel2Dto> {
    await this.service.calculateDiffAndRatio(entityCode, year);
    const plan = await this.service.findByEntityYearColumnType(
      entityCode,
      year,
      'PLAN',
    );
    return plan;
  }

  @Mutation(() => BalanceModel2Dto)
  async updateBalanceModel2(
    @Args('input') input: UpdateBalanceModel2Input,
  ): Promise<BalanceModel2Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteBalanceModel2(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
