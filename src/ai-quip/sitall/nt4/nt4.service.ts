import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Nt4ProductionOrder } from './entities/nt4.entity';
import { Nt4Dto } from './dto/nt4.dto';
import { CreateNt4Input } from './dto/create-nt4.input';
import { UpdateNt4Input } from './dto/update-nt4.input';
import { PaginationNt4Dto } from './dto/pagination-nt4.dto';
import { Nt4DtoPaginateOutDto } from './dto/nt4dto-paginate-out.dto';

@Injectable()
export class Nt4Service {
  constructor(
    @InjectRepository(Nt4ProductionOrder)
    private readonly repository: Repository<Nt4ProductionOrder>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateNt4Input): Promise<Nt4Dto> {
    const entity = this.repository.create({
      ...input,
      issueDate: new Date(input.issueDate),
      scheduledWork: input.scheduledWork?.map((s) => ({
        ...s,
        plannedStartDate: new Date(s.plannedStartDate),
        plannedEndDate: new Date(s.plannedEndDate),
      })),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Nt4ProductionOrder;
    return this.mapper.map(saved, Nt4ProductionOrder, Nt4Dto);
  }

  async findAll(args: PaginationNt4Dto): Promise<Nt4DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('nt4');

    if (args.workshop) {
      qb.andWhere('nt4.workshop ILIKE :workshop', {
        workshop: `%${args.workshop}%`,
      });
    }
    if (args.period) {
      qb.andWhere('nt4.period = :period', { period: args.period });
    }
    if (args.status) {
      qb.andWhere('nt4.status = :status', { status: args.status });
    }

    qb.orderBy('nt4.issueDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Nt4ProductionOrder, Nt4Dto);

    return new Nt4DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Nt4Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`NT-4 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Nt4ProductionOrder, Nt4Dto);
  }

  async findByWorkshopAndPeriod(
    workshop: string,
    period: string,
  ): Promise<Nt4Dto | null> {
    const entity = await this.repository.findOne({
      where: { workshop, period },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Nt4ProductionOrder, Nt4Dto);
  }

  async findByWorkshop(workshop: string): Promise<Nt4Dto[]> {
    const entities = await this.repository.find({
      where: { workshop },
      order: { issueDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Nt4ProductionOrder, Nt4Dto);
  }

  async update(input: UpdateNt4Input): Promise<Nt4Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`NT-4 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Nt4ProductionOrder;
    return this.mapper.map(saved, Nt4ProductionOrder, Nt4Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
