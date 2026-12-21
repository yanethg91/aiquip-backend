import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Nt3OrderRegister } from './entities/nt3.entity';
import { Nt3Dto } from './dto/nt3.dto';
import { CreateNt3Input } from './dto/create-nt3.input';
import { UpdateNt3Input } from './dto/update-nt3.input';
import { PaginationNt3Dto } from './dto/pagination-nt3.dto';
import { Nt3DtoPaginateOutDto } from './dto/nt3dto-paginate-out.dto';

@Injectable()
export class Nt3Service {
  constructor(
    @InjectRepository(Nt3OrderRegister)
    private readonly repository: Repository<Nt3OrderRegister>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateNt3Input): Promise<Nt3Dto> {
    const entity = this.repository.create({
      ...input,
      registrationDate: new Date(input.registrationDate),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Nt3OrderRegister;
    return this.mapper.map(saved, Nt3OrderRegister, Nt3Dto);
  }

  async findAll(args: PaginationNt3Dto): Promise<Nt3DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('nt3');

    if (args.workshop) {
      qb.andWhere('nt3.workshop ILIKE :workshop', {
        workshop: `%${args.workshop}%`,
      });
    }
    if (args.sigla) {
      qb.andWhere('nt3.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.workOrderNumber) {
      qb.andWhere('nt3.workOrderNumber ILIKE :workOrderNumber', {
        workOrderNumber: `%${args.workOrderNumber}%`,
      });
    }
    if (args.status) {
      qb.andWhere('nt3.status = :status', { status: args.status });
    }

    qb.orderBy('nt3.registrationDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Nt3OrderRegister, Nt3Dto);

    return new Nt3DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Nt3Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new NotFoundException(`NT-3 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Nt3OrderRegister, Nt3Dto);
  }

  async findByWorkOrderNumber(workOrderNumber: string): Promise<Nt3Dto | null> {
    const entity = await this.repository.findOne({
      where: { workOrderNumber },
    });
    if (!entity) return null;
    return this.mapper.map(entity, Nt3OrderRegister, Nt3Dto);
  }

  async findByWorkshop(workshop: string): Promise<Nt3Dto[]> {
    const entities = await this.repository.find({
      where: { workshop },
      order: { registrationDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Nt3OrderRegister, Nt3Dto);
  }

  async update(input: UpdateNt3Input): Promise<Nt3Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`NT-3 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Nt3OrderRegister;
    return this.mapper.map(saved, Nt3OrderRegister, Nt3Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
