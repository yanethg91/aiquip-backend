import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp8SparePart } from './entities/mtp8.entity';
import { Mtp8Dto } from './dto/mtp8.dto';
import { CreateMtp8Input } from './dto/create-mtp8.input';
import { UpdateMtp8Input } from './dto/update-mtp8.input';
import { PaginationMtp8Dto } from './dto/pagination-mtp8.dto';
import { Mtp8DtoPaginateOutDto } from './dto/mtp8dto-paginate-out.dto';

@Injectable()
export class Mtp8Service {
  constructor(
    @InjectRepository(Mtp8SparePart)
    private readonly repository: Repository<Mtp8SparePart>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp8Input): Promise<Mtp8Dto> {
    const entity = this.repository.create({
      ...input,
      requiredDate: new Date(input.requiredDate),
      warehouseCheckDate: input.warehouseCheckDate
        ? new Date(input.warehouseCheckDate)
        : null,
      securedDate: input.securedDate ? new Date(input.securedDate) : null,
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp8SparePart;
    return this.mapper.map(saved, Mtp8SparePart, Mtp8Dto);
  }

  async findAll(args: PaginationMtp8Dto): Promise<Mtp8DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp8');

    if (args.sigla) {
      qb.andWhere('mtp8.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.partCode) {
      qb.andWhere('mtp8.partCode ILIKE :partCode', {
        partCode: `%${args.partCode}%`,
      });
    }
    if (args.supplyResponsible) {
      qb.andWhere('mtp8.supplyResponsible ILIKE :supplyResponsible', {
        supplyResponsible: `%${args.supplyResponsible}%`,
      });
    }
    if (args.checkedInWarehouse !== undefined) {
      qb.andWhere('mtp8.checkedInWarehouse = :checkedInWarehouse', {
        checkedInWarehouse: args.checkedInWarehouse,
      });
    }
    if (args.partsSecured !== undefined) {
      qb.andWhere('mtp8.partsSecured = :partsSecured', {
        partsSecured: args.partsSecured,
      });
    }
    if (args.requiredDateFrom) {
      qb.andWhere('mtp8.requiredDate >= :requiredDateFrom', {
        requiredDateFrom: args.requiredDateFrom,
      });
    }
    if (args.requiredDateTo) {
      qb.andWhere('mtp8.requiredDate <= :requiredDateTo', {
        requiredDateTo: args.requiredDateTo,
      });
    }

    qb.orderBy('mtp8.requiredDate', 'ASC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp8SparePart, Mtp8Dto);

    return new Mtp8DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp8Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-8 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp8SparePart, Mtp8Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp8Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { requiredDate: 'ASC' },
    });
    return this.mapper.mapArray(entities, Mtp8SparePart, Mtp8Dto);
  }

  async findPendingBySupplyResponsible(
    supplyResponsible: string,
  ): Promise<Mtp8Dto[]> {
    const entities = await this.repository.find({
      where: { supplyResponsible, partsSecured: false },
      order: { requiredDate: 'ASC' },
    });
    return this.mapper.mapArray(entities, Mtp8SparePart, Mtp8Dto);
  }

  async update(input: UpdateMtp8Input): Promise<Mtp8Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-8 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp8SparePart;
    return this.mapper.map(saved, Mtp8SparePart, Mtp8Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
