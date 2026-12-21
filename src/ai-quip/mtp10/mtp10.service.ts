import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp10Warning } from './entities/mtp10.entity';
import { Mtp10Dto } from './dto/mtp10.dto';
import { CreateMtp10Input } from './dto/create-mtp10.input';
import { UpdateMtp10Input } from './dto/update-mtp10.input';
import { PaginationMtp10Dto } from './dto/pagination-mtp10.dto';
import { Mtp10DtoPaginateOutDto } from './dto/mtp10dto-paginate-out.dto';

@Injectable()
export class Mtp10Service {
  constructor(
    @InjectRepository(Mtp10Warning)
    private readonly repository: Repository<Mtp10Warning>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp10Input): Promise<Mtp10Dto> {
    const entity = this.repository.create({
      ...input,
      plannedDate: new Date(input.plannedDate),
      arrivalDate: input.arrivalDate ? new Date(input.arrivalDate) : null,
      departureDate: input.departureDate ? new Date(input.departureDate) : null,
      lastRGDate: input.lastRGDate ? new Date(input.lastRGDate) : null,
      lastMotorDate: input.lastMotorDate ? new Date(input.lastMotorDate) : null,
      sentToEnterpriseDate: input.sentToEnterpriseDate
        ? new Date(input.sentToEnterpriseDate)
        : null,
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp10Warning;
    return this.mapper.map(saved, Mtp10Warning, Mtp10Dto);
  }

  async findAll(args: PaginationMtp10Dto): Promise<Mtp10DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp10');

    if (args.sigla) {
      qb.andWhere('mtp10.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.workshop) {
      qb.andWhere('mtp10.workshop ILIKE :workshop', {
        workshop: `%${args.workshop}%`,
      });
    }
    if (args.status) {
      qb.andWhere('mtp10.status = :status', { status: args.status });
    }
    if (args.plannedDateFrom) {
      qb.andWhere('mtp10.plannedDate >= :plannedDateFrom', {
        plannedDateFrom: args.plannedDateFrom,
      });
    }
    if (args.plannedDateTo) {
      qb.andWhere('mtp10.plannedDate <= :plannedDateTo', {
        plannedDateTo: args.plannedDateTo,
      });
    }

    qb.orderBy('mtp10.plannedDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp10Warning, Mtp10Dto);

    return new Mtp10DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp10Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-10 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp10Warning, Mtp10Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp10Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { plannedDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Mtp10Warning, Mtp10Dto);
  }

  async findPendingWarnings(): Promise<Mtp10Dto[]> {
    const entities = await this.repository.find({
      where: { status: 'PENDING' },
      order: { plannedDate: 'ASC' },
    });
    return this.mapper.mapArray(entities, Mtp10Warning, Mtp10Dto);
  }

  async update(input: UpdateMtp10Input): Promise<Mtp10Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-10 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp10Warning;
    return this.mapper.map(saved, Mtp10Warning, Mtp10Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
