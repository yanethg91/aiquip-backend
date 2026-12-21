import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HistoricalSeries } from './entities/historical-series.entity';
import { HistoricalSeriesDto } from './dto/historical-series.dto';
import { CreateHistoricalSeriesInput } from './dto/create-historical-series.input';
import { UpdateHistoricalSeriesInput } from './dto/update-historical-series.input';
import { PaginationHistoricalSeriesDto } from './dto/pagination-historical-series.dto';
import { HistoricalSeriesDtoPaginateOutDto } from './dto/historicalseriesdto-paginate-out.dto';

@Injectable()
export class HistoricalSeriesService {
  constructor(
    @InjectRepository(HistoricalSeries)
    private readonly repository: Repository<HistoricalSeries>,
  ) {}

  async create(
    input: CreateHistoricalSeriesInput,
  ): Promise<HistoricalSeriesDto> {
    const entity = this.repository.create(input as HistoricalSeries);
    const saved = (await this.repository.save(entity)) as unknown as HistoricalSeries;
    return HistoricalSeriesDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationHistoricalSeriesDto,
  ): Promise<HistoricalSeriesDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('hs');

    if (args.entityCode) {
      qb.andWhere('hs.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('hs.year = :year', { year: args.year });
    }
    if (args.periodType) {
      qb.andWhere('hs.periodType = :periodType', {
        periodType: args.periodType,
      });
    }
    if (args.seriesType) {
      qb.andWhere('hs.seriesType = :seriesType', {
        seriesType: args.seriesType,
      });
    }

    qb.orderBy('hs.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => HistoricalSeriesDto.fromEntity(item));

    return new HistoricalSeriesDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<HistoricalSeriesDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `HistoricalSeries con ID ${id} no encontrada`,
      );
    return HistoricalSeriesDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<HistoricalSeriesDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => HistoricalSeriesDto.fromEntity(entity));
  }

  async update(
    input: UpdateHistoricalSeriesInput,
  ): Promise<HistoricalSeriesDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `HistoricalSeries con ID ${input.id} no encontrada`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as HistoricalSeries;
    return HistoricalSeriesDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
