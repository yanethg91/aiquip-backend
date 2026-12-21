import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductionC33 } from './entities/production-c33.entity';
import { ProductionC33Dto } from './dto/production-c33.dto';
import { CreateProductionC33Input } from './dto/create-production-c33.input';
import { UpdateProductionC33Input } from './dto/update-production-c33.input';
import { PaginationProductionC33Dto } from './dto/pagination-production-c33.dto';
import { ProductionC33DtoPaginateOutDto } from './dto/productionc33dto-paginate-out.dto';

@Injectable()
export class ProductionC33Service {
  constructor(
    @InjectRepository(ProductionC33)
    private readonly repository: Repository<ProductionC33>,
  ) {}

  async create(input: CreateProductionC33Input): Promise<ProductionC33Dto> {
    const entity = this.repository.create(input as ProductionC33);
    const saved = (await this.repository.save(entity)) as unknown as ProductionC33;
    return ProductionC33Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationProductionC33Dto,
  ): Promise<ProductionC33DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('pc33');

    if (args.year) {
      qb.andWhere('pc33.year = :year', { year: args.year });
    }
    if (args.month) {
      qb.andWhere('pc33.month = :month', { month: args.month });
    }
    if (args.equipmentCode) {
      qb.andWhere('pc33.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('pc33.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.equipmentType) {
      qb.andWhere('pc33.equipmentType ILIKE :equipmentType', {
        equipmentType: `%${args.equipmentType}%`,
      });
    }

    qb.orderBy('pc33.year', 'DESC')
      .addOrderBy('pc33.month', 'DESC')
      .addOrderBy('pc33.equipmentCode', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => ProductionC33Dto.fromEntity(item));

    return new ProductionC33DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<ProductionC33Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Production C33 con ID ${id} no encontrado`);
    return ProductionC33Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<ProductionC33Dto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode, year },
      order: { month: 'ASC' },
    });
    return entities.map((entity) => ProductionC33Dto.fromEntity(entity));
  }

  async update(input: UpdateProductionC33Input): Promise<ProductionC33Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Production C33 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as ProductionC33;
    return ProductionC33Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
