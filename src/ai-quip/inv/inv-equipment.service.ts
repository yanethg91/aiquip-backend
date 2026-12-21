import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvEquipment } from './entities/inv-equipment.entity';
import { InvEquipmentDto } from './dto/inv-equipment.dto';
import { CreateInvEquipmentInput } from './dto/create-inv-equipment.input';
import { UpdateInvEquipmentInput } from './dto/update-inv-equipment.input';
import { PaginationInvEquipmentDto } from './dto/pagination-inv-equipment.dto';
import { InvEquipmentDtoPaginateOutDto } from './dto/invequipmentdto-paginate-out.dto';

@Injectable()
export class InvEquipmentService {
  constructor(
    @InjectRepository(InvEquipment)
    private readonly repository: Repository<InvEquipment>,
  ) {}

  async create(input: CreateInvEquipmentInput): Promise<InvEquipmentDto> {
    const entity = this.repository.create(input as unknown as InvEquipment);
    const saved = (await this.repository.save(entity)) as unknown as InvEquipment;
    return InvEquipmentDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvEquipmentDto,
  ): Promise<InvEquipmentDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ie');

    if (args.entityCode)
      qb.andWhere('ie.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('ie.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.status)
      qb.andWhere('ie.status = :status', { status: args.status });
    if (args.isActive !== undefined)
      qb.andWhere('ie.isActive = :isActive', { isActive: args.isActive });

    qb.orderBy('ie.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => InvEquipmentDto.fromEntity(item));

    return new InvEquipmentDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvEquipmentDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`InvEquipment con ID ${id} no encontrado`);
    return InvEquipmentDto.fromEntity(entity);
  }

  async findByEntity(entityCode: string): Promise<InvEquipmentDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { sigla: 'ASC' },
    });
    return entities.map((e) => InvEquipmentDto.fromEntity(e));
  }

  async update(input: UpdateInvEquipmentInput): Promise<InvEquipmentDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvEquipment con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvEquipment;
    return InvEquipmentDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
