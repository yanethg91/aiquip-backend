import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp42Record } from './entities/mtp4-2.entity';
import { Mtp42Dto } from './dto/mtp4-2.dto';
import { CreateMtp42Input } from './dto/create-mtp4-2.input';
import { UpdateMtp42Input } from './dto/update-mtp4-2.input';
import { PaginationMtp42Dto } from './dto/pagination-mtp4-2.dto';
import { Mtp42DtoPaginateOutDto } from './dto/mtp42dto-paginate-out.dto';

@Injectable()
export class Mtp42Service {
  constructor(
    @InjectRepository(Mtp42Record)
    private readonly repository: Repository<Mtp42Record>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp42Input): Promise<Mtp42Dto> {
    const entity = this.repository.create({
      ...input,
      consumptionEquivalences: input.consumptionEquivalences?.map((e) => ({
        ...e,
        date: new Date(e.date),
      })),
      userHistory: input.userHistory?.map((u) => ({
        ...u,
        startDate: new Date(u.startDate),
        endDate: u.endDate ? new Date(u.endDate) : undefined,
      })),
      expeditionDate: new Date(input.expeditionDate),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp42Record;
    return this.mapper.map(saved, Mtp42Record, Mtp42Dto);
  }

  async findAll(args: PaginationMtp42Dto): Promise<Mtp42DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp42');

    if (args.sigla) {
      qb.andWhere('mtp42.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.category) {
      qb.andWhere('mtp42.category = :category', { category: args.category });
    }
    if (args.isActive !== undefined) {
      qb.andWhere('mtp42.isActive = :isActive', { isActive: args.isActive });
    }

    qb.orderBy('mtp42.sigla', 'ASC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp42Record, Mtp42Dto);

    return new Mtp42DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp42Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-4-2 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp42Record, Mtp42Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp42Dto | null> {
    const entity = await this.repository.findOne({ where: { sigla } });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp42Record, Mtp42Dto);
  }

  async getTheoreticalConsumption(
    sigla: string,
    date: Date = new Date(),
  ): Promise<number> {
    const record = await this.findBySigla(sigla);
    if (!record || !record.consumptionEquivalences?.length) return 0;
    const validEquiv = record.consumptionEquivalences
      .filter((e) => new Date(e.date) <= date)
      .sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      )[0];
    return validEquiv?.theoreticalConsumption || 0;
  }

  async update(input: UpdateMtp42Input): Promise<Mtp42Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-4-2 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp42Record;
    return this.mapper.map(saved, Mtp42Record, Mtp42Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
