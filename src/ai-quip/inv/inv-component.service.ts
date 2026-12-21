import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvComponent } from './entities/inv-component.entity';
import { InvComponentDto } from './dto/inv-component.dto';
import { CreateInvComponentInput } from './dto/create-inv-component.input';
import { UpdateInvComponentInput } from './dto/update-inv-component.input';
import { PaginationInvComponentDto } from './dto/pagination-inv-component.dto';
import { InvComponentDtoPaginateOutDto } from './dto/invcomponentdto-paginate-out.dto';

@Injectable()
export class InvComponentService {
  constructor(
    @InjectRepository(InvComponent)
    private readonly repository: Repository<InvComponent>,
  ) {}

  async create(input: CreateInvComponentInput): Promise<InvComponentDto> {
    const entity = this.repository.create(input as unknown as InvComponent);
    const saved = (await this.repository.save(entity)) as unknown as InvComponent;
    return InvComponentDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvComponentDto,
  ): Promise<InvComponentDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ic');
    if (args.entityCode)
      qb.andWhere('ic.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('ic.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.componentType)
      qb.andWhere('ic.componentType = :componentType', {
        componentType: args.componentType,
      });
    qb.orderBy('ic.createdAt', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => InvComponentDto.fromEntity(item));
    return new InvComponentDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvComponentDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`InvComponent con ID ${id} no encontrado`);
    return InvComponentDto.fromEntity(entity);
  }

  async findByEntity(entityCode: string): Promise<InvComponentDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { componentType: 'ASC' },
    });
    return entities.map((e) => InvComponentDto.fromEntity(e));
  }

  async update(input: UpdateInvComponentInput): Promise<InvComponentDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvComponent con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvComponent;
    return InvComponentDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
