import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp12Norm } from './entities/mtp12.entity';
import { Mtp12Dto } from './dto/mtp12.dto';
import { CreateMtp12Input } from './dto/create-mtp12.input';
import { UpdateMtp12Input } from './dto/update-mtp12.input';
import { PaginationMtp12Dto } from './dto/pagination-mtp12.dto';
import { Mtp12DtoPaginateOutDto } from './dto/mtp12dto-paginate-out.dto';

@Injectable()
export class Mtp12Service {
  constructor(
    @InjectRepository(Mtp12Norm)
    private readonly repository: Repository<Mtp12Norm>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp12Input): Promise<Mtp12Dto> {
    const entity = this.repository.create(input as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp12Norm;
    return this.mapper.map(saved, Mtp12Norm, Mtp12Dto);
  }

  async findAll(args: PaginationMtp12Dto): Promise<Mtp12DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp12');

    if (args.brandModel) {
      qb.andWhere('mtp12.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.serviceCode) {
      qb.andWhere('mtp12.serviceCode = :serviceCode', {
        serviceCode: args.serviceCode,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('mtp12.equipmentType = :equipmentType', {
        equipmentType: args.equipmentType,
      });
    }
    if (args.isActive !== undefined) {
      qb.andWhere('mtp12.isActive = :isActive', { isActive: args.isActive });
    }

    qb.orderBy('mtp12.brandModel', 'ASC')
      .addOrderBy('mtp12.serviceCode', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp12Norm, Mtp12Dto);

    return new Mtp12DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp12Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-12 norma con ID ${id} no encontrada`);
    return this.mapper.map(entity, Mtp12Norm, Mtp12Dto);
  }

  async findByBrandModelAndService(
    brandModel: string,
    serviceCode: string,
    date: Date = new Date(),
  ): Promise<Mtp12Dto | null> {
    const entity = await this.repository.findOne({
      where: {
        brandModel,
        serviceCode,
        isActive: true,
        validFrom: LessThanOrEqual(date),
      },
      order: { validFrom: 'DESC' },
    });
    if (!entity) return null;
    if (entity.validTo && entity.validTo < date) return null;
    return this.mapper.map(entity, Mtp12Norm, Mtp12Dto);
  }

  async findActiveNorms(
    brandModel: string,
    date: Date = new Date(),
  ): Promise<Mtp12Dto[]> {
    const entities = await this.repository.find({
      where: {
        brandModel,
        isActive: true,
        validFrom: LessThanOrEqual(date),
      },
      order: { serviceCode: 'ASC', validFrom: 'DESC' },
    });
    return this.mapper.mapArray(
      entities.filter((e) => !e.validTo || e.validTo >= date),
      Mtp12Norm,
      Mtp12Dto,
    );
  }

  async update(input: UpdateMtp12Input): Promise<Mtp12Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `MTP-12 norma con ID ${input.id} no encontrada`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp12Norm;
    return this.mapper.map(saved, Mtp12Norm, Mtp12Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }

  async getNormIntervalLiters(
    brandModel: string,
    serviceCode: string,
    theoreticalConsumption: number,
    date: Date = new Date(),
  ): Promise<number> {
    const norm = await this.findByBrandModelAndService(
      brandModel,
      serviceCode,
      date,
    );
    if (!norm) return 0;
    if (norm.intervalUnit === 'LITERS') return norm.intervalValue;
    if (norm.intervalUnit === 'HOURS')
      return norm.intervalValue * theoreticalConsumption;
    if (norm.intervalUnit === 'KM')
      return norm.intervalValue / theoreticalConsumption;
    return 0;
  }
}
