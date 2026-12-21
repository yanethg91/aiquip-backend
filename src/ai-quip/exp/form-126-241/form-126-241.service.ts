import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Form126_241 } from './entities/form-126-241.entity';
import { Form126_241Dto } from './dto/form-126-241.dto';
import { CreateForm126_241Input } from './dto/create-form-126-241.input';
import { UpdateForm126_241Input } from './dto/update-form-126-241.input';
import { PaginationForm126_241Dto } from './dto/pagination-form-126-241.dto';
import { Form126_241DtoPaginateOutDto } from './dto/form126_241dto-paginate-out.dto';

@Injectable()
export class Form126_241Service {
  constructor(
    @InjectRepository(Form126_241)
    private readonly repository: Repository<Form126_241>,
  ) {}

  async create(input: CreateForm126_241Input): Promise<Form126_241Dto> {
    const entity = this.repository.create(input as Form126_241);
    const saved = (await this.repository.save(entity)) as unknown as Form126_241;
    return Form126_241Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationForm126_241Dto,
  ): Promise<Form126_241DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('f');

    if (args.year) {
      qb.andWhere('f.year = :year', { year: args.year });
    }
    if (args.quarter) {
      qb.andWhere('f.quarter = :quarter', { quarter: args.quarter });
    }
    if (args.equipmentCode) {
      qb.andWhere('f.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }

    qb.orderBy('f.year', 'DESC')
      .addOrderBy('f.quarter', 'DESC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => Form126_241Dto.fromEntity(item));

    return new Form126_241DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<Form126_241Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `Formulario 126-241 con ID ${id} no encontrado`,
      );
    return Form126_241Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<Form126_241Dto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode },
      order: { year: 'DESC', quarter: 'DESC' },
    });
    return entities.map((entity) => Form126_241Dto.fromEntity(entity));
  }

  async update(input: UpdateForm126_241Input): Promise<Form126_241Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Formulario 126-241 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Form126_241;
    return Form126_241Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
