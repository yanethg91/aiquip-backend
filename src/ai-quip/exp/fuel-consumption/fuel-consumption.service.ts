import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FuelConsumption } from './entities/fuel-consumption.entity';
import { FuelConsumptionDto } from './dto/fuel-consumption.dto';
import { CreateFuelConsumptionInput } from './dto/create-fuel-consumption.input';
import { UpdateFuelConsumptionInput } from './dto/update-fuel-consumption.input';
import { PaginationFuelConsumptionDto } from './dto/pagination-fuel-consumption.dto';
import { FuelConsumptionDtoPaginateOutDto } from './dto/fuelconsumptiondto-paginate-out.dto';

@Injectable()
export class FuelConsumptionService {
  constructor(
    @InjectRepository(FuelConsumption)
    private readonly repository: Repository<FuelConsumption>,
  ) {}

  async create(input: CreateFuelConsumptionInput): Promise<FuelConsumptionDto> {
    const entity = this.repository.create(input as FuelConsumption);
    const saved = (await this.repository.save(entity)) as unknown as FuelConsumption;
    return FuelConsumptionDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationFuelConsumptionDto,
  ): Promise<FuelConsumptionDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('fc');

    if (args.equipmentCode) {
      qb.andWhere('fc.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('fc.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('fc.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }

    qb.orderBy('fc.equipmentCode', 'ASC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => FuelConsumptionDto.fromEntity(item));

    return new FuelConsumptionDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<FuelConsumptionDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `Fuel Consumption con ID ${id} no encontrado`,
      );
    return FuelConsumptionDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<FuelConsumptionDto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => FuelConsumptionDto.fromEntity(entity));
  }

  async update(input: UpdateFuelConsumptionInput): Promise<FuelConsumptionDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Fuel Consumption con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as FuelConsumption;
    return FuelConsumptionDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
