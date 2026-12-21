import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { AuditLogDto } from './dto/audit-log.dto';
import { CreateAuditLogInput } from './dto/create-audit-log.input';
import { UpdateAuditLogInput } from './dto/update-audit-log.input';
import { PaginationAuditLogDto } from './dto/pagination-audit-log.dto';
import { AuditLogDtoPaginateOutDto } from './dto/auditlogdto-paginate-out.dto';

@Injectable()
export class AuditLogService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly repository: Repository<AuditLog>,
  ) {}

  async create(input: CreateAuditLogInput): Promise<AuditLogDto> {
    const entity = this.repository.create(input as AuditLog);
    const saved = (await this.repository.save(entity)) as unknown as AuditLog;
    return AuditLogDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationAuditLogDto,
  ): Promise<AuditLogDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('al');

    if (args.entityType) {
      qb.andWhere('al.entityType = :entityType', {
        entityType: args.entityType,
      });
    }
    if (args.entityId) {
      qb.andWhere('al.entityId = :entityId', { entityId: args.entityId });
    }
    if (args.action) {
      qb.andWhere('al.action = :action', { action: args.action });
    }
    if (args.userId) {
      qb.andWhere('al.userId = :userId', { userId: args.userId });
    }

    qb.orderBy('al.timestamp', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => AuditLogDto.fromEntity(item));

    return new AuditLogDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<AuditLogDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`AuditLog con ID ${id} no encontrado`);
    return AuditLogDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<AuditLogDto[]> {
    const entities = await this.repository.find({
      order: { timestamp: 'DESC' },
    });
    return entities.map((entity) => AuditLogDto.fromEntity(entity));
  }

  async update(input: UpdateAuditLogInput): Promise<AuditLogDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`AuditLog con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as AuditLog;
    return AuditLogDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
