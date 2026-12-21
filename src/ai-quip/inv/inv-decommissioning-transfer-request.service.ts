import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvDecommissioningTransferRequestDto } from './dto/inv-decommissioning-transfer-request.dto';
import { CreateInvDecommissioningTransferRequestInput } from './dto/create-inv-decommissioning-transfer-request.input';
import { UpdateInvDecommissioningTransferRequestInput } from './dto/update-inv-decommissioning-transfer-request.input';
import { PaginationInvDecommissioningTransferRequestDto } from './dto/pagination-inv-decommissioning-transfer-request.dto';
import { InvDecommissioningTransferRequestDtoPaginateOutDto } from './dto/invdecommissioningtransferrequestdto-paginate-out.dto';

@Injectable()
export class InvDecommissioningTransferRequestService {
  constructor(
    @InjectRepository(InvDecommissioningTransferRequest)
    private readonly repository: Repository<InvDecommissioningTransferRequest>,
  ) {}

  async create(
    input: CreateInvDecommissioningTransferRequestInput,
  ): Promise<InvDecommissioningTransferRequestDto> {
    const entity = this.repository.create(
      input as unknown as InvDecommissioningTransferRequest,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningTransferRequest;
    return InvDecommissioningTransferRequestDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvDecommissioningTransferRequestDto,
  ): Promise<InvDecommissioningTransferRequestDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('idtr');
    if (args.entityCode)
      qb.andWhere('idtr.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('idtr.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.status)
      qb.andWhere('idtr.status = :status', { status: args.status });
    qb.orderBy('idtr.requestDate', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      InvDecommissioningTransferRequestDto.fromEntity(item),
    );
    return new InvDecommissioningTransferRequestDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvDecommissioningTransferRequestDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningTransferRequest con ID ${id} no encontrado`,
      );
    return InvDecommissioningTransferRequestDto.fromEntity(entity);
  }

  async findByEntity(
    entityCode: string,
  ): Promise<InvDecommissioningTransferRequestDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { requestDate: 'DESC' },
    });
    return entities.map((e) =>
      InvDecommissioningTransferRequestDto.fromEntity(e),
    );
  }

  async update(
    input: UpdateInvDecommissioningTransferRequestInput,
  ): Promise<InvDecommissioningTransferRequestDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningTransferRequest con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningTransferRequest;
    return InvDecommissioningTransferRequestDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
