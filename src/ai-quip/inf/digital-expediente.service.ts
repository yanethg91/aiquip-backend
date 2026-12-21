import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { DigitalExpedienteDto } from './dto/digital-expediente.dto';
import { CreateDigitalExpedienteInput } from './dto/create-digital-expediente.input';
import { UpdateDigitalExpedienteInput } from './dto/update-digital-expediente.input';
import { PaginationDigitalExpedienteDto } from './dto/pagination-digital-expediente.dto';
import { DigitalExpedienteDtoPaginateOutDto } from './dto/digitalexpedientedto-paginate-out.dto';

@Injectable()
export class DigitalExpedienteService {
  constructor(
    @InjectRepository(DigitalExpediente)
    private readonly repository: Repository<DigitalExpediente>,
  ) {}

  async create(
    input: CreateDigitalExpedienteInput,
  ): Promise<DigitalExpedienteDto> {
    const entity = this.repository.create(input as DigitalExpediente);
    const saved = (await this.repository.save(entity)) as unknown as DigitalExpediente;
    return DigitalExpedienteDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationDigitalExpedienteDto,
  ): Promise<DigitalExpedienteDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('de');

    if (args.equipmentSigla) {
      qb.andWhere('de.equipmentSigla = :equipmentSigla', {
        equipmentSigla: args.equipmentSigla,
      });
    }
    if (args.category) {
      qb.andWhere('de.category = :category', { category: args.category });
    }
    if (args.documentType) {
      qb.andWhere('de.documentType = :documentType', {
        documentType: args.documentType,
      });
    }

    qb.orderBy('de.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => DigitalExpedienteDto.fromEntity(item));

    return new DigitalExpedienteDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<DigitalExpedienteDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `DigitalExpediente con ID ${id} no encontrado`,
      );
    return DigitalExpedienteDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<DigitalExpedienteDto[]> {
    const entities = await this.repository.find({
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => DigitalExpedienteDto.fromEntity(entity));
  }

  async update(
    input: UpdateDigitalExpedienteInput,
  ): Promise<DigitalExpedienteDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `DigitalExpediente con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as DigitalExpediente;
    return DigitalExpedienteDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
