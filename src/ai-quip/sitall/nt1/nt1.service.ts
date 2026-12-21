import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Nt1Reception } from './entities/nt1.entity';
import { Nt1Dto } from './dto/nt1.dto';
import { CreateNt1Input } from './dto/create-nt1.input';
import { UpdateNt1Input } from './dto/update-nt1.input';
import { PaginationNt1Dto } from './dto/pagination-nt1.dto';
import { Nt1DtoPaginateOutDto } from './dto/nt1dto-paginate-out.dto';

@Injectable()
export class Nt1Service {
  constructor(
    @InjectRepository(Nt1Reception)
    private readonly repository: Repository<Nt1Reception>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateNt1Input): Promise<Nt1Dto> {
    const entity = this.repository.create({
      ...input,
      receptionDate: new Date(input.receptionDate),
      componentsCondition: input.componentsCondition?.map((c) => ({ ...c })),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Nt1Reception;
    return this.mapper.map(saved, Nt1Reception, Nt1Dto);
  }

  async findAll(args: PaginationNt1Dto): Promise<Nt1DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('nt1');

    if (args.sigla) {
      qb.andWhere('nt1.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.workOrderNumber) {
      qb.andWhere('nt1.workOrderNumber ILIKE :workOrderNumber', {
        workOrderNumber: `%${args.workOrderNumber}%`,
      });
    }
    if (args.status) {
      qb.andWhere('nt1.status = :status', { status: args.status });
    }
    if (args.receptionDateFrom) {
      qb.andWhere('nt1.receptionDate >= :receptionDateFrom', {
        receptionDateFrom: args.receptionDateFrom,
      });
    }
    if (args.receptionDateTo) {
      qb.andWhere('nt1.receptionDate <= :receptionDateTo', {
        receptionDateTo: args.receptionDateTo,
      });
    }

    qb.orderBy('nt1.receptionDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Nt1Reception, Nt1Dto);

    return new Nt1DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Nt1Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`NT-1 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Nt1Reception, Nt1Dto);
  }

  async findByWorkOrderNumber(workOrderNumber: string): Promise<Nt1Dto | null> {
    const entity = await this.repository.findOne({
      where: { workOrderNumber },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Nt1Reception, Nt1Dto);
  }

  async findBySigla(sigla: string): Promise<Nt1Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { receptionDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Nt1Reception, Nt1Dto);
  }

  async update(input: UpdateNt1Input): Promise<Nt1Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`NT-1 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Nt1Reception;
    return this.mapper.map(saved, Nt1Reception, Nt1Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
