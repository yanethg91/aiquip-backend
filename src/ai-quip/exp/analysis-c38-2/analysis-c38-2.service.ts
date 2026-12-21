import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalysisC38_2 } from './entities/analysis-c38-2.entity';
import { AnalysisC38_2Dto } from './dto/analysis-c38-2.dto';
import { CreateAnalysisC38_2Input } from './dto/create-analysis-c38-2.input';
import { UpdateAnalysisC38_2Input } from './dto/update-analysis-c38-2.input';
import { PaginationAnalysisC38_2Dto } from './dto/pagination-analysis-c38-2.dto';
import { AnalysisC38_2DtoPaginateOutDto } from './dto/analysisc38_2dto-paginate-out.dto';

@Injectable()
export class AnalysisC38_2Service {
  constructor(
    @InjectRepository(AnalysisC38_2)
    private readonly repository: Repository<AnalysisC38_2>,
  ) {}

  async create(input: CreateAnalysisC38_2Input): Promise<AnalysisC38_2Dto> {
    const entity = this.repository.create(input as AnalysisC38_2);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC38_2;
    return AnalysisC38_2Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationAnalysisC38_2Dto,
  ): Promise<AnalysisC38_2DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ac382');

    if (args.year) {
      qb.andWhere('ac382.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('ac382.month = :month', { month: args.month });
    }

    qb.orderBy('ac382.year', 'DESC')
      .addOrderBy('ac382.month', 'DESC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => AnalysisC38_2Dto.fromEntity(item));

    return new AnalysisC38_2DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<AnalysisC38_2Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Analysis C38-2 con ID ${id} no encontrado`);
    return AnalysisC38_2Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<AnalysisC38_2Dto[]> {
    const entities = await this.repository.find({
      where: { year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => AnalysisC38_2Dto.fromEntity(entity));
  }

  async update(input: UpdateAnalysisC38_2Input): Promise<AnalysisC38_2Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Analysis C38-2 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as AnalysisC38_2;
    return AnalysisC38_2Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
