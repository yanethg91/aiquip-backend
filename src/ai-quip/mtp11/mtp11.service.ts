import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp11FuelLogbook } from './entities/mtp11.entity';
import { Mtp11Dto } from './dto/mtp11.dto';
import { CreateMtp11Input } from './dto/create-mtp11.input';
import { UpdateMtp11Input } from './dto/update-mtp11.input';
import { PaginationMtp11Dto } from './dto/pagination-mtp11.dto';
import { Mtp11DtoPaginateOutDto } from './dto/mtp11dto-paginate-out.dto';

@Injectable()
export class Mtp11Service {
  constructor(
    @InjectRepository(Mtp11FuelLogbook)
    private readonly repository: Repository<Mtp11FuelLogbook>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp11Input): Promise<Mtp11Dto> {
    const entity = this.repository.create({
      ...input,
      date: new Date(input.date),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp11FuelLogbook;
    return this.mapper.map(saved, Mtp11FuelLogbook, Mtp11Dto);
  }

  async findAll(args: PaginationMtp11Dto): Promise<Mtp11DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp11');

    if (args.sigla) {
      qb.andWhere('mtp11.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.fuelType) {
      qb.andWhere('mtp11.fuelType = :fuelType', { fuelType: args.fuelType });
    }
    if (args.dateFrom) {
      qb.andWhere('mtp11.date >= :dateFrom', { dateFrom: args.dateFrom });
    }
    if (args.dateTo) {
      qb.andWhere('mtp11.date <= :dateTo', { dateTo: args.dateTo });
    }

    qb.orderBy('mtp11.date', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp11FuelLogbook, Mtp11Dto);

    return new Mtp11DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp11Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-11 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp11FuelLogbook, Mtp11Dto);
  }

  async findBySiglaAndDate(
    sigla: string,
    date: Date,
  ): Promise<Mtp11Dto | null> {
    const entity = await this.repository.findOne({ where: { sigla, date } });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp11FuelLogbook, Mtp11Dto);
  }

  async findMonthlyBySigla(
    sigla: string,
    year: string,
    month: number,
  ): Promise<Mtp11Dto[]> {
    const startDate = new Date(parseInt(year), month - 1, 1);
    const endDate = new Date(parseInt(year), month, 0, 23, 59, 59);
    const entities = await this.repository.find({
      where: { sigla, date: Between(startDate, endDate) },
      order: { date: 'ASC' },
    });
    return this.mapper.mapArray(entities, Mtp11FuelLogbook, Mtp11Dto);
  }

  async getMonthlyTotal(
    sigla: string,
    year: string,
    month: number,
  ): Promise<number> {
    const startDate = new Date(parseInt(year), month - 1, 1);
    const endDate = new Date(parseInt(year), month, 0, 23, 59, 59);
    const result = await this.repository
      .createQueryBuilder('mtp11')
      .select('SUM(mtp11.fuelSupplied)', 'total')
      .where('mtp11.sigla = :sigla', { sigla })
      .andWhere('mtp11.date BETWEEN :start AND :end', {
        start: startDate,
        end: endDate,
      })
      .getRawOne();
    return parseFloat(result?.total || '0');
  }

  async update(input: UpdateMtp11Input): Promise<Mtp11Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-11 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp11FuelLogbook;
    return this.mapper.map(saved, Mtp11FuelLogbook, Mtp11Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
