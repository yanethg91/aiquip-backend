import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { T4Tag } from './entities/t4.entity';
import { T4Dto } from './dto/t4.dto';
import { CreateT4Input } from './dto/create-t4.input';
import { UpdateT4Input } from './dto/update-t4.input';
import { PaginationT4Dto } from './dto/pagination-t4.dto';
import { T4DtoPaginateOutDto } from './dto/t4dto-paginate-out.dto';

@Injectable()
export class T4Service {
  constructor(
    @InjectRepository(T4Tag)
    private readonly repository: Repository<T4Tag>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateT4Input): Promise<T4Dto> {
    const entity = this.repository.create({
      ...input,
      tagDate: new Date(input.tagDate),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as T4Tag;
    return this.mapper.map(saved, T4Tag, T4Dto);
  }

  async findAll(args: PaginationT4Dto): Promise<T4DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('t4');

    if (args.workshop) {
      qb.andWhere('t4.workshop ILIKE :workshop', {
        workshop: `%${args.workshop}%`,
      });
    }
    if (args.sigla) {
      qb.andWhere('t4.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.componentNumber) {
      qb.andWhere('t4.componentNumber ILIKE :componentNumber', {
        componentNumber: `%${args.componentNumber}%`,
      });
    }
    if (args.status) {
      qb.andWhere('t4.status = :status', { status: args.status });
    }

    qb.orderBy('t4.tagDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, T4Tag, T4Dto);

    return new T4DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<T4Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`T-4 con ID ${id} no encontrado`);
    return this.mapper.map(entity, T4Tag, T4Dto);
  }

  async findBySigla(sigla: string): Promise<T4Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { tagDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, T4Tag, T4Dto);
  }

  async findByWorkshop(workshop: string): Promise<T4Dto[]> {
    const entities = await this.repository.find({
      where: { workshop },
      order: { tagDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, T4Tag, T4Dto);
  }

  async update(input: UpdateT4Input): Promise<T4Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`T-4 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as T4Tag;
    return this.mapper.map(saved, T4Tag, T4Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
