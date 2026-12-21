import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UtilizationC34 } from './entities/utilization-c34.entity';
import { UtilizationC34Dto } from './dto/utilization-c34.dto';
import { CreateUtilizationC34Input } from './dto/create-utilization-c34.input';
import { UpdateUtilizationC34Input } from './dto/update-utilization-c34.input';
import { PaginationUtilizationC34Dto } from './dto/pagination-utilization-c34.dto';
import { UtilizationC34DtoPaginateOutDto } from './dto/utilizationc34dto-paginate-out.dto';

@Injectable()
export class UtilizationC34Service {
  constructor(
    @InjectRepository(UtilizationC34)
    private readonly repository: Repository<UtilizationC34>,
  ) {}

  async create(input: CreateUtilizationC34Input): Promise<UtilizationC34Dto> {
    const entity = this.repository.create(input as UtilizationC34);
    const saved = (await this.repository.save(entity)) as unknown as UtilizationC34;
    return UtilizationC34Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationUtilizationC34Dto,
  ): Promise<UtilizationC34DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('uc34');

    if (args.year) {
      qb.andWhere('uc34.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('uc34.month = :month', { month: args.month });
    }
    if (args.equipmentCode) {
      qb.andWhere('uc34.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('uc34.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('uc34.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }

    qb.orderBy('uc34.year', 'DESC')
      .addOrderBy('uc34.month', 'DESC')
      .addOrderBy('uc34.equipmentCode', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => UtilizationC34Dto.fromEntity(item));

    return new UtilizationC34DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<UtilizationC34Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Utilization C34 con ID ${id} no encontrado`);
    return UtilizationC34Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<UtilizationC34Dto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode, year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => UtilizationC34Dto.fromEntity(entity));
  }

  async update(input: UpdateUtilizationC34Input): Promise<UtilizationC34Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Utilization C34 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as UtilizationC34;
    return UtilizationC34Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
