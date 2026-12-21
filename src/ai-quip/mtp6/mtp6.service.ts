import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp6DailyControl, CycleService } from './entities/mtp6.entity';
import { Mtp6Dto } from './dto/mtp6.dto';
import { CreateMtp6Input } from './dto/create-mtp6.input';
import { UpdateMtp6Input } from './dto/update-mtp6.input';
import { PaginationMtp6Dto } from './dto/pagination-mtp6.dto';
import { Mtp6DtoPaginateOutDto } from './dto/mtp6dto-paginate-out.dto';

@Injectable()
export class Mtp6Service {
  constructor(
    @InjectRepository(Mtp6DailyControl)
    private readonly repository: Repository<Mtp6DailyControl>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp6Input): Promise<Mtp6Dto> {
    const entity = this.repository.create({
      ...input,
      date: new Date(input.date),
      cycleServices: input.cycleServices?.map((s) => ({
        ...s,
        coincidentServices: s.coincidentServices || [],
      })),
      executionDate: input.executionDate ? new Date(input.executionDate) : null,
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp6DailyControl;
    return this.mapper.map(saved, Mtp6DailyControl, Mtp6Dto);
  }

  async findAll(args: PaginationMtp6Dto): Promise<Mtp6DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp6');

    if (args.sigla) {
      qb.andWhere('mtp6.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.year) {
      qb.andWhere('mtp6.year = :year', { year: args.year });
    }
    if (args.semester) {
      qb.andWhere('mtp6.semester = :semester', { semester: args.semester });
    }
    if (args.dateFrom) {
      qb.andWhere('mtp6.date >= :dateFrom', { dateFrom: args.dateFrom });
    }
    if (args.dateTo) {
      qb.andWhere('mtp6.date <= :dateTo', { dateTo: args.dateTo });
    }

    qb.orderBy('mtp6.date', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp6DailyControl, Mtp6Dto);

    return new Mtp6DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp6Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-6 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp6DailyControl, Mtp6Dto);
  }

  async findBySiglaAndDate(sigla: string, date: Date): Promise<Mtp6Dto | null> {
    const entity = await this.repository.findOne({ where: { sigla, date } });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp6DailyControl, Mtp6Dto);
  }

  async findLatestBySigla(sigla: string): Promise<Mtp6Dto | null> {
    const entity = await this.repository.findOne({
      where: { sigla },
      order: { date: 'DESC' },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp6DailyControl, Mtp6Dto);
  }

  async findMonthlyBySigla(
    sigla: string,
    year: string,
    month: number,
  ): Promise<Mtp6Dto[]> {
    const startDate = new Date(parseInt(year), month - 1, 1);
    const endDate = new Date(parseInt(year), month, 0, 23, 59, 59);
    const entities = await this.repository.find({
      where: { sigla, date: Between(startDate, endDate) },
      order: { date: 'ASC' },
    });
    return this.mapper.mapArray(entities, Mtp6DailyControl, Mtp6Dto);
  }

  async getCycleServices(
    sigla: string,
    year: string,
    semester: '1' | '2',
  ): Promise<CycleService[]> {
    const entity = await this.repository.findOne({
      where: { sigla, year, semester },
      order: { date: 'DESC' },
    });
    return entity?.cycleServices || [];
  }

  async update(input: UpdateMtp6Input): Promise<Mtp6Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-6 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp6DailyControl;
    return this.mapper.map(saved, Mtp6DailyControl, Mtp6Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
