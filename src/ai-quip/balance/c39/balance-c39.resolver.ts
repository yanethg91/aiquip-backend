import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { BalanceC3901Dto } from './dto/balance-c39-01.dto';
import { BalanceC3902Dto } from './dto/balance-c39-02.dto';
import { BalanceC3903Dto } from './dto/balance-c39-03.dto';
import { PaginationBalanceC3901Dto } from './dto/pagination-balance-c39-01.dto';
import { PaginationBalanceC3902Dto } from './dto/pagination-balance-c39-02.dto';
import { PaginationBalanceC3903Dto } from './dto/pagination-balance-c39-03.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { BalanceC39Service } from './balance-c39.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';

@Resolver()
@UseGuards(PermissionsGuard)
export class BalanceC39Resolver {
  constructor(private readonly service: BalanceC39Service) {}

  @Query(() => PaginateOutDto)
  async balanceC3901(
    @Args('args', { nullable: true }) args: PaginationBalanceC3901Dto,
  ): Promise<PaginateOutDto<BalanceC3901Dto>> {
    return this.service.findAllC3901(args || new PaginationBalanceC3901Dto());
  }

  @Query(() => PaginateOutDto)
  async balanceC3902(
    @Args('args', { nullable: true }) args: PaginationBalanceC3902Dto,
  ): Promise<PaginateOutDto<BalanceC3902Dto>> {
    return this.service.findAllC3902(args || new PaginationBalanceC3902Dto());
  }

  @Query(() => PaginateOutDto)
  async balanceC3903(
    @Args('args', { nullable: true }) args: PaginationBalanceC3903Dto,
  ): Promise<PaginateOutDto<BalanceC3903Dto>> {
    return this.service.findAllC3903(args || new PaginationBalanceC3903Dto());
  }
}
