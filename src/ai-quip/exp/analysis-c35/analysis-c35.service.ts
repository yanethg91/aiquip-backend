import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysisC35 } from './entities/analysis-c35.entity';
import { AnalysisC35Dto } from './dto/analysis-c35.dto';
import { CreateAnalysisC35Input } from './dto/create-analysis-c35.input';
import { UpdateAnalysisC35Input } from './dto/update-analysis-c35.input';
import { PaginationAnalysisC35Dto } from './dto/pagination-analysis-c35.dto';
import { AnalysisC35DtoPaginateOutDto } from './dto/analysisc35dto-paginate-out.dto';

@Injectable()
export class AnalysisC35Service {
  constructor(
    @InjectRepository(AnalysisC35)
    private readonly repository: Repository<AnalysisC35>,
  ) {}

  async create(input: CreateAnalysisC35Input): Promise<AnalysisC35Dto> {
    const entity = this.repository.create(input as AnalysisC35);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC35;
    return AnalysisC35Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationAnalysisC35Dto,
  ): Promise<AnalysisC35DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ac35');

    if (args.year) {
      qb.andWhere('ac35.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('ac35.month = :month', { month: args.month });
    }
    if (args.brigade) {
      qb.andWhere('ac35.brigade ILIKE :brigade', {
        brigade: `%${args.brigade}%`,
      });
    }

    qb.orderBy('ac35.year', 'DESC')
      .addOrderBy('ac35.month', 'DESC')
      .addOrderBy('ac35.brigade', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => AnalysisC35Dto.fromEntity(item));

    return new AnalysisC35DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<AnalysisC35Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Analysis C35 con ID ${id} no encontrado`);
    return AnalysisC35Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<AnalysisC35Dto[]> {
    const entities = await this.repository.find({
      where: { brigade: entityCode, year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => AnalysisC35Dto.fromEntity(entity));
  }

  async update(input: UpdateAnalysisC35Input): Promise<AnalysisC35Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Analysis C35 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC35;
    return AnalysisC35Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
