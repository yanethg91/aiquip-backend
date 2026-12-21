import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysisC37 } from './entities/analysis-c37.entity';
import { AnalysisC37Dto } from './dto/analysis-c37.dto';
import { CreateAnalysisC37Input } from './dto/create-analysis-c37.input';
import { UpdateAnalysisC37Input } from './dto/update-analysis-c37.input';
import { PaginationAnalysisC37Dto } from './dto/pagination-analysis-c37.dto';
import { AnalysisC37DtoPaginateOutDto } from './dto/analysisc37dto-paginate-out.dto';

@Injectable()
export class AnalysisC37Service {
  constructor(
    @InjectRepository(AnalysisC37)
    private readonly repository: Repository<AnalysisC37>,
  ) {}

  async create(input: CreateAnalysisC37Input): Promise<AnalysisC37Dto> {
    const entity = this.repository.create(input as AnalysisC37);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC37;
    return AnalysisC37Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationAnalysisC37Dto,
  ): Promise<AnalysisC37DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ac37');

    if (args.year) {
      qb.andWhere('ac37.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('ac37.month = :month', { month: args.month });
    }
    if (args.equipmentCode) {
      qb.andWhere('ac37.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('ac37.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('ac37.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }

    qb.orderBy('ac37.year', 'DESC')
      .addOrderBy('ac37.month', 'DESC')
      .addOrderBy('ac37.equipmentCode', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => AnalysisC37Dto.fromEntity(item));

    return new AnalysisC37DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<AnalysisC37Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Analysis C37 con ID ${id} no encontrado`);
    return AnalysisC37Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<AnalysisC37Dto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode, year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => AnalysisC37Dto.fromEntity(entity));
  }

  async update(input: UpdateAnalysisC37Input): Promise<AnalysisC37Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Analysis C37 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC37;
    return AnalysisC37Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
