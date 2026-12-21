import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Form126_254 } from './entities/form-126-254.entity';
import { Form126_254Dto } from './dto/form-126-254.dto';
import { CreateForm126_254Input } from './dto/create-form-126-254.input';
import { UpdateForm126_254Input } from './dto/update-form-126-254.input';
import { PaginationForm126_254Dto } from './dto/pagination-form-126-254.dto';
import { Form126_254DtoPaginateOutDto } from './dto/form126_254dto-paginate-out.dto';

@Injectable()
export class Form126_254Service {
  constructor(
    @InjectRepository(Form126_254)
    private readonly repository: Repository<Form126_254>,
  ) {}

  async create(input: CreateForm126_254Input): Promise<Form126_254Dto> {
    const entity = this.repository.create(input as Form126_254);
    const saved = (await this.repository.save(entity)) as unknown as Form126_254;
    return Form126_254Dto.fromEntity(saved);
  }

  async findAll(
    args: PaginationForm126_254Dto,
  ): Promise<Form126_254DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('f');

    if (args.year) {
      qb.andWhere('f.year = :year', { year: args.year });
    }
    if (args.equipmentCode) {
      qb.andWhere('f.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }

    qb.orderBy('f.year', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => Form126_254Dto.fromEntity(item));

    return new Form126_254DtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<Form126_254Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `Formulario 126-254 con ID ${id} no encontrado`,
      );
    return Form126_254Dto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<Form126_254Dto[]> {
    const entities = await this.repository.find({
      where: { equipmentCode: entityCode },
      order: { year: 'DESC' },
    });
    return entities.map((entity) => Form126_254Dto.fromEntity(entity));
  }

  async update(input: UpdateForm126_254Input): Promise<Form126_254Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Formulario 126-254 con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Form126_254;
    return Form126_254Dto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
