import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Nt2WorkOrder } from './entities/nt2.entity';
import { Nt2Dto } from './dto/nt2.dto';
import { CreateNt2Input } from './dto/create-nt2.input';
import { UpdateNt2Input } from './dto/update-nt2.input';
import { PaginationNt2Dto } from './dto/pagination-nt2.dto';
import { Nt2DtoPaginateOutDto } from './dto/nt2dto-paginate-out.dto';

@Injectable()
export class Nt2Service {
  constructor(
    @InjectRepository(Nt2WorkOrder)
    private readonly repository: Repository<Nt2WorkOrder>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateNt2Input): Promise<Nt2Dto> {
    const entity = this.repository.create({
      ...input,
      startDate: new Date(input.startDate),
      endDate: input.endDate ? new Date(input.endDate) : null,
      labors: input.labors?.map((l) => ({ ...l })),
      materials: input.materials?.map((m) => ({ ...m })),
      workshopTimes: input.workshopTimes?.map((w) => ({
        ...w,
        date: new Date(w.date),
        interruptions: w.interruptions?.map((i) => ({ ...i })),
      })),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Nt2WorkOrder;
    return this.mapper.map(saved, Nt2WorkOrder, Nt2Dto);
  }

  async findAll(args: PaginationNt2Dto): Promise<Nt2DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('nt2');

    if (args.sigla) {
      qb.andWhere('nt2.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.workshop) {
      qb.andWhere('nt2.workshop ILIKE :workshop', {
        workshop: `%${args.workshop}%`,
      });
    }
    if (args.workOrderNumber) {
      qb.andWhere('nt2.workOrderNumber ILIKE :workOrderNumber', {
        workOrderNumber: `%${args.workOrderNumber}%`,
      });
    }
    if (args.status) {
      qb.andWhere('nt2.status = :status', { status: args.status });
    }
    if (args.startDateFrom) {
      qb.andWhere('nt2.startDate >= :startDateFrom', {
        startDateFrom: args.startDateFrom,
      });
    }
    if (args.startDateTo) {
      qb.andWhere('nt2.startDate <= :startDateTo', {
        startDateTo: args.startDateTo,
      });
    }

    qb.orderBy('nt2.startDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Nt2WorkOrder, Nt2Dto);

    return new Nt2DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Nt2Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`NT-2 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Nt2WorkOrder, Nt2Dto);
  }

  async findByWorkOrderNumber(workOrderNumber: string): Promise<Nt2Dto | null> {
    const entity = await this.repository.findOne({
      where: { workOrderNumber },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Nt2WorkOrder, Nt2Dto);
  }

  async findBySigla(sigla: string): Promise<Nt2Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { startDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Nt2WorkOrder, Nt2Dto);
  }

  async findByWorkshop(workshop: string): Promise<Nt2Dto[]> {
    const entities = await this.repository.find({
      where: { workshop },
      order: { startDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Nt2WorkOrder, Nt2Dto);
  }

  async calculateCosts(id: string): Promise<Nt2Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`NT-2 con ID ${id} no encontrado`);

    // Calculate labor cost
    const laborCost =
      entity.labors?.reduce((sum, l) => sum + l.normHours * l.hourlyRate, 0) ||
      0;

    // Calculate materials cost
    const materialsCost =
      entity.materials?.reduce(
        (sum, m) => sum + m.quantity * m.officialPrice,
        0,
      ) || 0;

    // Total cost (labor + materials + overhead)
    const totalCost =
      laborCost + materialsCost + (entity.workshopOverheadCost || 0);

    entity.laborCost = laborCost;
    entity.materialsCost = materialsCost;
    entity.totalCost = totalCost;

    const saved = (await this.repository.save(entity)) as unknown as Nt2WorkOrder;
    return this.mapper.map(saved, Nt2WorkOrder, Nt2Dto);
  }

  async update(input: UpdateNt2Input): Promise<Nt2Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`NT-2 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Nt2WorkOrder;
    return this.mapper.map(saved, Nt2WorkOrder, Nt2Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
