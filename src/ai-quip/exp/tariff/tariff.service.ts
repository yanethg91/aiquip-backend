import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tariff } from './entities/tariff.entity';
import { TariffDto } from './dto/tariff.dto';
import { CreateTariffInput } from './dto/create-tariff.input';
import { UpdateTariffInput } from './dto/update-tariff.input';
import { PaginationTariffDto } from './dto/pagination-tariff.dto';
import { TariffDtoPaginateOutDto } from './dto/tariffdto-paginate-out.dto';

@Injectable()
export class TariffService {
  constructor(
    @InjectRepository(Tariff)
    private readonly repository: Repository<Tariff>,
  ) {}

  async create(input: CreateTariffInput): Promise<TariffDto> {
    const entity = this.repository.create(input as Tariff);
    const saved = (await this.repository.save(entity)) as unknown as Tariff;
    return TariffDto.fromEntity(saved);
  }

  async findAll(args: PaginationTariffDto): Promise<TariffDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('t');

    if (args.equipmentCode) {
      qb.andWhere('t.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('t.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('t.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }

    qb.orderBy('t.equipmentCode', 'ASC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => TariffDto.fromEntity(item));

    return new TariffDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<TariffDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Tarifa con ID ${id} no encontrada`);
    return TariffDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<TariffDto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => TariffDto.fromEntity(entity));
  }

  async update(input: UpdateTariffInput): Promise<TariffDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`Tarifa con ID ${input.id} no encontrada`);

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Tariff;
    return TariffDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
