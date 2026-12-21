import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvOperatorAssignmentDto } from './dto/inv-operator-assignment.dto';
import { CreateInvOperatorAssignmentInput } from './dto/create-inv-operator-assignment.input';
import { UpdateInvOperatorAssignmentInput } from './dto/update-inv-operator-assignment.input';
import { PaginationInvOperatorAssignmentDto } from './dto/pagination-inv-operator-assignment.dto';
import { InvOperatorAssignmentDtoPaginateOutDto } from './dto/invoperatorassignmentdto-paginate-out.dto';

@Injectable()
export class InvOperatorAssignmentService {
  constructor(
    @InjectRepository(InvOperatorAssignment)
    private readonly repository: Repository<InvOperatorAssignment>,
  ) {}

  async create(
    input: CreateInvOperatorAssignmentInput,
  ): Promise<InvOperatorAssignmentDto> {
    const entity = this.repository.create(
      input as unknown as InvOperatorAssignment,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvOperatorAssignment;
    return InvOperatorAssignmentDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvOperatorAssignmentDto,
  ): Promise<InvOperatorAssignmentDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ioa');
    if (args.entityCode)
      qb.andWhere('ioa.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('ioa.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    qb.orderBy('ioa.fromDate', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      InvOperatorAssignmentDto.fromEntity(item),
    );
    return new InvOperatorAssignmentDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvOperatorAssignmentDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvOperatorAssignment con ID ${id} no encontrado`,
      );
    return InvOperatorAssignmentDto.fromEntity(entity);
  }

  async findByEntity(entityCode: string): Promise<InvOperatorAssignmentDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { fromDate: 'DESC' },
    });
    return entities.map((e) => InvOperatorAssignmentDto.fromEntity(e));
  }

  async update(
    input: UpdateInvOperatorAssignmentInput,
  ): Promise<InvOperatorAssignmentDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvOperatorAssignment con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvOperatorAssignment;
    return InvOperatorAssignmentDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
