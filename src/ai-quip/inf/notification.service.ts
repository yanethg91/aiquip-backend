import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { NotificationDto } from './dto/notification.dto';
import { CreateNotificationInput } from './dto/create-notification.input';
import { UpdateNotificationInput } from './dto/update-notification.input';
import { PaginationNotificationDto } from './dto/pagination-notification.dto';
import { NotificationDtoPaginateOutDto } from './dto/notificationdto-paginate-out.dto';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private readonly repository: Repository<Notification>,
  ) {}

  async create(input: CreateNotificationInput): Promise<NotificationDto> {
    const entity = this.repository.create(input as Notification);
    const saved = (await this.repository.save(entity)) as unknown as Notification;
    return NotificationDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationNotificationDto,
  ): Promise<NotificationDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('n');

    if (args.entityCode) {
      qb.andWhere('n.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    }
    if (args.year) {
      qb.andWhere('n.year = :year', { year: args.year });
    }
    if (args.type) {
      qb.andWhere('n.type = :type', { type: args.type });
    }
    if (args.readStatus !== undefined) {
      qb.andWhere('n.readStatus = :readStatus', {
        readStatus: args.readStatus,
      });
    }

    qb.orderBy('n.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => NotificationDto.fromEntity(item));

    return new NotificationDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<NotificationDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`Notification con ID ${id} no encontrada`);
    return NotificationDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<NotificationDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => NotificationDto.fromEntity(entity));
  }

  async update(input: UpdateNotificationInput): Promise<NotificationDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `Notification con ID ${input.id} no encontrada`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Notification;
    return NotificationDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
