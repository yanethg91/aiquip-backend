import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReportConfig } from './entities/report-config.entity';
import { ReportConfigDto } from './dto/report-config.dto';
import { CreateReportConfigInput } from './dto/create-report-config.input';
import { UpdateReportConfigInput } from './dto/update-report-config.input';
import { PaginationReportConfigDto } from './dto/pagination-report-config.dto';
import { ReportConfigDtoPaginateOutDto } from './dto/reportconfigdto-paginate-out.dto';

@Injectable()
export class ReportConfigService {
  constructor(
    @InjectRepository(ReportConfig)
    private readonly repository: Repository<ReportConfig>,
  ) {}

  async create(input: CreateReportConfigInput): Promise<ReportConfigDto> {
    const entity = this.repository.create(input as ReportConfig);
    const saved = (await this.repository.save(entity)) as unknown as ReportConfig;
    return ReportConfigDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationReportConfigDto,
  ): Promise<ReportConfigDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('rc');

    if (args.entityCode) {
      qb.andWhere('rc.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('rc.year = :year', { year: args.year });
    }
    if (args.periodType) {
      qb.andWhere('rc.periodType = :periodType', {
        periodType: args.periodType,
      });
    }
    if (args.reportType) {
      qb.andWhere('rc.reportType = :reportType', {
        reportType: args.reportType,
      });
    }

    qb.orderBy('rc.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => ReportConfigDto.fromEntity(item));

    return new ReportConfigDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<ReportConfigDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`ReportConfig con ID ${id} no encontrado`);
    return ReportConfigDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<ReportConfigDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => ReportConfigDto.fromEntity(entity));
  }

  async update(input: UpdateReportConfigInput): Promise<ReportConfigDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `ReportConfig con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as ReportConfig;
    return ReportConfigDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
