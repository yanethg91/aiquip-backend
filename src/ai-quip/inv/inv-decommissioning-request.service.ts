import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDecommissioningRequestDto } from './dto/inv-decommissioning-request.dto';
import { CreateInvDecommissioningRequestInput } from './dto/create-inv-decommissioning-request.input';
import { UpdateInvDecommissioningRequestInput } from './dto/update-inv-decommissioning-request.input';
import { PaginationInvDecommissioningRequestDto } from './dto/pagination-inv-decommissioning-request.dto';
import { InvDecommissioningRequestDtoPaginateOutDto } from './dto/invdecommissioningrequestdto-paginate-out.dto';

@Injectable()
export class InvDecommissioningRequestService {
  constructor(
    @InjectRepository(InvDecommissioningRequest)
    private readonly repository: Repository<InvDecommissioningRequest>,
  ) {}

  async create(
    input: CreateInvDecommissioningRequestInput,
  ): Promise<InvDecommissioningRequestDto> {
    const entity = this.repository.create(
      input as unknown as InvDecommissioningRequest,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningRequest;
    return InvDecommissioningRequestDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvDecommissioningRequestDto,
  ): Promise<InvDecommissioningRequestDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('idr');
    if (args.entityCode)
      qb.andWhere('idr.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('idr.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.status)
      qb.andWhere('idr.status = :status', { status: args.status });
    qb.orderBy('idr.requestDate', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      InvDecommissioningRequestDto.fromEntity(item),
    );
    return new InvDecommissioningRequestDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvDecommissioningRequestDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningRequest con ID ${id} no encontrado`,
      );
    return InvDecommissioningRequestDto.fromEntity(entity);
  }

  async findByEntity(
    entityCode: string,
  ): Promise<InvDecommissioningRequestDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { requestDate: 'DESC' },
    });
    return entities.map((e) => InvDecommissioningRequestDto.fromEntity(e));
  }

  async update(
    input: UpdateInvDecommissioningRequestInput,
  ): Promise<InvDecommissioningRequestDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningRequest con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningRequest;
    return InvDecommissioningRequestDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
