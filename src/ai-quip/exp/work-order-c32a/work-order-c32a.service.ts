import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkOrderC32A } from './entities/work-order-c32a.entity';
import { WorkOrderC32ADto } from './dto/work-order-c32a.dto';
import { CreateWorkOrderC32AInput } from './dto/create-work-order-c32a.input';
import { UpdateWorkOrderC32AInput } from './dto/update-work-order-c32a.input';
import { PaginationWorkOrderC32ADto } from './dto/pagination-work-order-c32a.dto';
import { WorkOrderC32ADtoPaginateOutDto } from './dto/workorderc32adto-paginate-out.dto';

@Injectable()
export class WorkOrderC32AService {
  constructor(
    @InjectRepository(WorkOrderC32A)
    private readonly repository: Repository<WorkOrderC32A>,
  ) {}

  async create(input: CreateWorkOrderC32AInput): Promise<WorkOrderC32ADto> {
    const entity = this.repository.create(input as WorkOrderC32A);
    const saved = (await this.repository.save(entity)) as unknown as WorkOrderC32A;
    return WorkOrderC32ADto.fromEntity(saved);
  }

  async findAll(
    args: PaginationWorkOrderC32ADto,
  ): Promise<WorkOrderC32ADtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('woc32a');

    if (args.date) {
      qb.andWhere('woc32a.date = :date', { date: args.date });
    }
    if (args.equipmentCode) {
      qb.andWhere('woc32a.equipmentCode = :equipmentCode', {
        equipmentCode: args.equipmentCode,
      });
    }
    if (args.brandModel) {
      qb.andWhere('woc32a.brandModel ILIKE :brandModel', {
        brandModel: `%${args.brandModel}%`,
      });
    }
    if (args.company) {
      qb.andWhere('woc32a.company ILIKE :company', {
        company: `%${args.company}%`,
      });
    }
    if (args.brigade) {
      qb.andWhere('woc32a.brigade ILIKE :brigade', {
        brigade: `%${args.brigade}%`,
      });
    }

    qb.orderBy('woc32a.date', 'DESC')
      .addOrderBy('woc32a.equipmentCode', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => WorkOrderC32ADto.fromEntity(item));

    return new WorkOrderC32ADtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<WorkOrderC32ADto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Work Order C32A con ID ${id} no encontrado`);
    return WorkOrderC32ADto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<WorkOrderC32ADto[]> {
    const entities = await this.repository.find({
      where: { company: entityCode },
      order: { date: 'DESC' },
    });
    return entities.map((entity) => WorkOrderC32ADto.fromEntity(entity));
  }

  async update(input: UpdateWorkOrderC32AInput): Promise<WorkOrderC32ADto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Work Order C32A con ID ${input.id} no encontrado`,
      );

    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as WorkOrderC32A;
    return WorkOrderC32ADto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
