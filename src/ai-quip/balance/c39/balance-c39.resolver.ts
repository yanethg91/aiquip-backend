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
import { BalanceC3901DtoPaginateOutDto } from './dto/balancec3901dto-paginate-out.dto';
import { BalanceC3902DtoPaginateOutDto } from './dto/balancec3902dto-paginate-out.dto';
import { BalanceC3903DtoPaginateOutDto } from './dto/balancec3903dto-paginate-out.dto';

@Resolver()
@UseGuards(PermissionsGuard)
export class BalanceC39Resolver {
  constructor(private readonly service: BalanceC39Service) {}

  @Query(() => BalanceC3901DtoPaginateOutDto)
  async balanceC3901(
    @Args('args', { nullable: true }) args: PaginationBalanceC3901Dto,
  ): Promise<BalanceC3901DtoPaginateOutDto> {
    return this.service.findAllC3901(args || new PaginationBalanceC3901Dto());
  }

  @Query(() => BalanceC3902DtoPaginateOutDto)
  async balanceC3902(
    @Args('args', { nullable: true }) args: PaginationBalanceC3902Dto,
  ): Promise<BalanceC3902DtoPaginateOutDto> {
    return this.service.findAllC3902(args || new PaginationBalanceC3902Dto());
  }

  @Query(() => BalanceC3903DtoPaginateOutDto)
  async balanceC3903(
    @Args('args', { nullable: true }) args: PaginationBalanceC3903Dto,
  ): Promise<BalanceC3903DtoPaginateOutDto> {
    return this.service.findAllC3903(args || new PaginationBalanceC3903Dto());
  }
}
