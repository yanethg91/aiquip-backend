import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvWeeklyParalysisDto } from './dto/inv-weekly-paralysis.dto';
import { CreateInvWeeklyParalysisInput } from './dto/create-inv-weekly-paralysis.input';
import { UpdateInvWeeklyParalysisInput } from './dto/update-inv-weekly-paralysis.input';
import { PaginationInvWeeklyParalysisDto } from './dto/pagination-inv-weekly-paralysis.dto';
import { InvWeeklyParalysisDtoPaginateOutDto } from './dto/invweeklyparalysisdto-paginate-out.dto';

@Injectable()
export class InvWeeklyParalysisService {
  constructor(
    @InjectRepository(InvWeeklyParalysis)
    private readonly repository: Repository<InvWeeklyParalysis>,
  ) {}

  async create(
    input: CreateInvWeeklyParalysisInput,
  ): Promise<InvWeeklyParalysisDto> {
    const entity = this.repository.create(
      input as unknown as InvWeeklyParalysis,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvWeeklyParalysis;
    return InvWeeklyParalysisDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvWeeklyParalysisDto,
  ): Promise<InvWeeklyParalysisDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('iwp');
    if (args.entityCode)
      qb.andWhere('iwp.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.typeCode)
      qb.andWhere('iwp.typeCode = :typeCode', { typeCode: args.typeCode });
    if (args.year) qb.andWhere('iwp.year = :year', { year: args.year });
    qb.orderBy('iwp.year', 'DESC')
      .addOrderBy('iwp.weekNumber', 'ASC')
      .skip(args.skip)
      .take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      InvWeeklyParalysisDto.fromEntity(item),
    );
    return new InvWeeklyParalysisDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvWeeklyParalysisDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvWeeklyParalysis con ID ${id} no encontrado`,
      );
    return InvWeeklyParalysisDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<InvWeeklyParalysisDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { weekNumber: 'ASC' },
    });
    return entities.map((e) => InvWeeklyParalysisDto.fromEntity(e));
  }

  async update(
    input: UpdateInvWeeklyParalysisInput,
  ): Promise<InvWeeklyParalysisDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvWeeklyParalysis con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvWeeklyParalysis;
    return InvWeeklyParalysisDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
