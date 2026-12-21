import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BalanceC3901 } from './entities/balance-c39-01.entity';
import { BalanceC3902 } from './entities/balance-c39-02.entity';
import { BalanceC3903 } from './entities/balance-c39-03.entity';
import { BalanceC3901Dto } from './dto/balance-c39-01.dto';
import { BalanceC3902Dto } from './dto/balance-c39-02.dto';
import { BalanceC3903Dto } from './dto/balance-c39-03.dto';
import { PaginationBalanceC3901Dto } from './dto/pagination-balance-c39-01.dto';
import { PaginationBalanceC3902Dto } from './dto/pagination-balance-c39-02.dto';
import { PaginationBalanceC3903Dto } from './dto/pagination-balance-c39-03.dto';
import { BalanceC3901DtoPaginateOutDto } from './dto/balancec3901dto-paginate-out.dto';
import { BalanceC3902DtoPaginateOutDto } from './dto/balancec3902dto-paginate-out.dto';
import { BalanceC3903DtoPaginateOutDto } from './dto/balancec3903dto-paginate-out.dto';
@Injectable()
export class BalanceC39Service {
  constructor(
    @InjectRepository(BalanceC3901)
    private readonly c3901Repo: Repository<BalanceC3901>,
    @InjectRepository(BalanceC3902)
    private readonly c3902Repo: Repository<BalanceC3902>,
    @InjectRepository(BalanceC3903)
    private readonly c3903Repo: Repository<BalanceC3903>,
  ) {}

  async findAllC3901(
    args: PaginationBalanceC3901Dto,
  ): Promise<BalanceC3901DtoPaginateOutDto> {
    const qb = this.c3901Repo.createQueryBuilder('c3901');

    if (args.entityCode) {
      qb.andWhere('c3901.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('c3901.year = :year', { year: args.year });
    }
    if (args.brandModel) {
      qb.andWhere('c3901.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }

    qb.orderBy('c3901.year', 'DESC')
      .addOrderBy('c3901.brandModel', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => BalanceC3901Dto.fromEntity(item));

    return new BalanceC3901DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findAllC3902(
    args: PaginationBalanceC3902Dto,
  ): Promise<BalanceC3902DtoPaginateOutDto> {
    const qb = this.c3902Repo.createQueryBuilder('c3902');

    if (args.entityCode) {
      qb.andWhere('c3902.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('c3902.year = :year', { year: args.year });
    }

    qb.orderBy('c3902.year', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => BalanceC3902Dto.fromEntity(item));

    return new BalanceC3902DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findAllC3903(
    args: PaginationBalanceC3903Dto,
  ): Promise<BalanceC3903DtoPaginateOutDto> {
    const qb = this.c3903Repo.createQueryBuilder('c3903');

    if (args.entityCode) {
      qb.andWhere('c3903.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('c3903.year = :year', { year: args.year });
    }
    if (args.brandModel) {
      qb.andWhere('c3903.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.solution) {
      qb.andWhere('c3903.solution = :solution', { solution: args.solution });
    }

    qb.orderBy('c3903.year', 'DESC')
      .addOrderBy('c3903.brandModel', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => BalanceC3903Dto.fromEntity(item));

    return new BalanceC3903DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }
}
