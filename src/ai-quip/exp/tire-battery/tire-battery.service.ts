import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TireBattery } from './entities/tire-battery.entity';
import { TireBatteryDto } from './dto/tire-battery.dto';
import { CreateTireBatteryInput } from './dto/create-tire-battery.input';
import { UpdateTireBatteryInput } from './dto/update-tire-battery.input';
import { PaginationTireBatteryDto } from './dto/pagination-tire-battery.dto';
import { TireBatteryDtoPaginateOutDto } from './dto/tirebatterydto-paginate-out.dto';

@Injectable()
export class TireBatteryService {
  constructor(
    @InjectRepository(TireBattery)
    private readonly repository: Repository<TireBattery>,
  ) {}

  async create(input: CreateTireBatteryInput): Promise<TireBatteryDto> {
    const entity = this.repository.create(input as TireBattery);
    const saved = (await this.repository.save(entity)) as unknown as TireBattery;
    return TireBatteryDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationTireBatteryDto,
  ): Promise<TireBatteryDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('tb');

    if (args.equipmentCode) {
      qb.andWhere('tb.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('tb.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('tb.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }
    if (args.itemType) {
      qb.andWhere('tb.itemType = :itemType', { itemType: args.itemType });
    }
    if (args.source) {
      qb.andWhere('tb.source ILIKE :source', { source: `%${args.source}%` });
    }

    qb.orderBy('tb.installationDate', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => TireBatteryDto.fromEntity(item));

    return new TireBatteryDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<TireBatteryDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Llanta/Batería con ID ${id} no encontrada`);
    return TireBatteryDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<TireBatteryDto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode },
      order: { installationDate: 'DESC' },
    });
    return entities.map((entity) => TireBatteryDto.fromEntity(entity));
  }

  async update(input: UpdateTireBatteryInput): Promise<TireBatteryDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Llanta/Batería con ID ${input.id} no encontrada`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as TireBattery;
    return TireBatteryDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
