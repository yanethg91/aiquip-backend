import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp13TireBattery } from './entities/mtp13.entity';
import { Mtp13Dto } from './dto/mtp13.dto';
import { CreateMtp13Input } from './dto/create-mtp13.input';
import { UpdateMtp13Input } from './dto/update-mtp13.input';
import { PaginationMtp13Dto } from './dto/pagination-mtp13.dto';
import { Mtp13DtoPaginateOutDto } from './dto/mtp13dto-paginate-out.dto';

@Injectable()
export class Mtp13Service {
  constructor(
    @InjectRepository(Mtp13TireBattery)
    private readonly repository: Repository<Mtp13TireBattery>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp13Input): Promise<Mtp13Dto> {
    const entity = this.repository.create({
      ...input,
      installationDate: new Date(input.installationDate),
      removalDate: input.removalDate ? new Date(input.removalDate) : null,
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp13TireBattery;
    return this.mapper.map(saved, Mtp13TireBattery, Mtp13Dto);
  }

  async findAll(args: PaginationMtp13Dto): Promise<Mtp13DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp13');

    if (args.sigla) {
      qb.andWhere('mtp13.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }
    if (args.type) {
      qb.andWhere('mtp13.type = :type', { type: args.type });
    }
    if (args.status) {
      qb.andWhere('mtp13.status = :status', { status: args.status });
    }
    if (args.installationDateFrom) {
      qb.andWhere('mtp13.installationDate >= :installationDateFrom', {
        installationDateFrom: args.installationDateFrom,
      });
    }
    if (args.installationDateTo) {
      qb.andWhere('mtp13.installationDate <= :installationDateTo', {
        installationDateTo: args.installationDateTo,
      });
    }

    qb.orderBy('mtp13.installationDate', 'DESC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp13TireBattery, Mtp13Dto);

    return new Mtp13DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp13Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-13 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp13TireBattery, Mtp13Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp13Dto[]> {
    const entities = await this.repository.find({
      where: { sigla },
      order: { installationDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Mtp13TireBattery, Mtp13Dto);
  }

  async findInstalledBySigla(sigla: string): Promise<Mtp13Dto[]> {
    const entities = await this.repository.find({
      where: { sigla, status: 'INSTALLED' },
      order: { installationDate: 'DESC' },
    });
    return this.mapper.mapArray(entities, Mtp13TireBattery, Mtp13Dto);
  }

  async update(input: UpdateMtp13Input): Promise<Mtp13Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-13 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp13TireBattery;
    return this.mapper.map(saved, Mtp13TireBattery, Mtp13Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
