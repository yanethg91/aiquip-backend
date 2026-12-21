import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysisC38_1 } from './entities/analysis-c38-1.entity';
import { AnalysisC38_1Dto } from './dto/analysis-c38-1.dto';
import { CreateAnalysisC38_1Input } from './dto/create-analysis-c38-1.input';
import { UpdateAnalysisC38_1Input } from './dto/update-analysis-c38-1.input';
import { PaginationAnalysisC38_1Dto } from './dto/pagination-analysis-c38-1.dto';
import { AnalysisC38_1DtoPaginateOutDto } from './dto/analysisc38_1dto-paginate-out.dto';

@Injectable()
export class AnalysisC38_1Service {
  constructor(
    @InjectRepository(AnalysisC38_1)
    private readonly repository: Repository<AnalysisC38_1>,
  ) {}

  async create(input: CreateAnalysisC38_1Input): Promise<AnalysisC38_1Dto> {
    const entity = this.repository.create(input as AnalysisC38_1);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC38_1;
    return AnalysisC38_1Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationAnalysisC38_1Dto,
  ): Promise<AnalysisC38_1DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ac381');

    if (args.year) {
      qb.andWhere('ac381.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('ac381.month = :month', { month: args.month });
    }

    qb.orderBy('ac381.year', 'DESC')
      .addOrderBy('ac381.month', 'DESC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => AnalysisC38_1Dto.fromEntity(item));

    return new AnalysisC38_1DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<AnalysisC38_1Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Analysis C38-1 con ID ${id} no encontrado`);
    return AnalysisC38_1Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<AnalysisC38_1Dto[]> {
    const entities = await this.repository.find({
      where: { year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => AnalysisC38_1Dto.fromEntity(entity));
  }

  async update(input: UpdateAnalysisC38_1Input): Promise<AnalysisC38_1Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Analysis C38-1 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC38_1;
    return AnalysisC38_1Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
