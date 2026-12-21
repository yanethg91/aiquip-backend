import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvTransferDto } from './dto/inv-transfer.dto';
import { CreateInvTransferInput } from './dto/create-inv-transfer.input';
import { UpdateInvTransferInput } from './dto/update-inv-transfer.input';
import { PaginationInvTransferDto } from './dto/pagination-inv-transfer.dto';
import { InvTransferDtoPaginateOutDto } from './dto/invtransferdto-paginate-out.dto';

@Injectable()
export class InvTransferService {
  constructor(
    @InjectRepository(InvTransfer)
    private readonly repository: Repository<InvTransfer>,
  ) {}

  async create(input: CreateInvTransferInput): Promise<InvTransferDto> {
    const entity = this.repository.create(input as unknown as InvTransfer);
    const saved = (await this.repository.save(entity)) as unknown as InvTransfer;
    return InvTransferDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvTransferDto,
  ): Promise<InvTransferDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('it');
    if (args.entityCode)
      qb.andWhere('it.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('it.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    qb.orderBy('it.transferDate', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => InvTransferDto.fromEntity(item));
    return new InvTransferDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvTransferDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`InvTransfer con ID ${id} no encontrado`);
    return InvTransferDto.fromEntity(entity);
  }

  async findByEntity(entityCode: string): Promise<InvTransferDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { transferDate: 'DESC' },
    });
    return entities.map((e) => InvTransferDto.fromEntity(e));
  }

  async update(input: UpdateInvTransferInput): Promise<InvTransferDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvTransfer con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvTransfer;
    return InvTransferDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
