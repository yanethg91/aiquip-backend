import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';
import { IndicatorDashboardDto } from './dto/indicator-dashboard.dto';
import { CreateIndicatorDashboardInput } from './dto/create-indicator-dashboard.input';
import { UpdateIndicatorDashboardInput } from './dto/update-indicator-dashboard.input';
import { PaginationIndicatorDashboardDto } from './dto/pagination-indicator-dashboard.dto';
import { IndicatorDashboardDtoPaginateOutDto } from './dto/indicatordashboarddto-paginate-out.dto';

@Injectable()
export class IndicatorDashboardService {
  constructor(
    @InjectRepository(IndicatorDashboard)
    private readonly repository: Repository<IndicatorDashboard>,
  ) {}

  async create(
    input: CreateIndicatorDashboardInput,
  ): Promise<IndicatorDashboardDto> {
    const entity = this.repository.create(input as IndicatorDashboard);
    const saved = (await this.repository.save(entity)) as unknown as IndicatorDashboard;
    return IndicatorDashboardDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationIndicatorDashboardDto,
  ): Promise<IndicatorDashboardDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('idash');

    if (args.indicatorCode) {
      qb.andWhere('idash.indicatorCode = :indicatorCode', {
        indicatorCode: args.indicatorCode,
      });
    }
    if (args.period) {
      qb.andWhere('idash.period = :period', { period: args.period });
    }
    if (args.entityCode) {
      qb.andWhere('idash.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('idash.year = :year', { year: args.year });
    }

    qb.orderBy('idash.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      IndicatorDashboardDto.fromEntity(item),
    );

    return new IndicatorDashboardDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<IndicatorDashboardDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `IndicatorDashboard con ID ${id} no encontrado`,
      );
    return IndicatorDashboardDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<IndicatorDashboardDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => IndicatorDashboardDto.fromEntity(entity));
  }

  async update(
    input: UpdateIndicatorDashboardInput,
  ): Promise<IndicatorDashboardDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `IndicatorDashboard con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as IndicatorDashboard;
    return IndicatorDashboardDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
