import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningDocumentDto } from './dto/inv-decommissioning-document.dto';
import { CreateInvDecommissioningDocumentInput } from './dto/create-inv-decommissioning-document.input';
import { UpdateInvDecommissioningDocumentInput } from './dto/update-inv-decommissioning-document.input';
import { PaginationInvDecommissioningDocumentDto } from './dto/pagination-inv-decommissioning-document.dto';
import { InvDecommissioningDocumentDtoPaginateOutDto } from './dto/invdecommissioningdocumentdto-paginate-out.dto';

@Injectable()
export class InvDecommissioningDocumentService {
  constructor(
    @InjectRepository(InvDecommissioningDocument)
    private readonly repository: Repository<InvDecommissioningDocument>,
  ) {}

  async create(
    input: CreateInvDecommissioningDocumentInput,
  ): Promise<InvDecommissioningDocumentDto> {
    const entity = this.repository.create(
      input as unknown as InvDecommissioningDocument,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningDocument;
    return InvDecommissioningDocumentDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvDecommissioningDocumentDto,
  ): Promise<InvDecommissioningDocumentDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('idd');
    if (args.entityCode)
      qb.andWhere('idd.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('idd.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.documentType)
      qb.andWhere('idd.documentType = :documentType', {
        documentType: args.documentType,
      });
    qb.orderBy('idd.documentDate', 'DESC').skip(args.skip).take(args.take);
    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) =>
      InvDecommissioningDocumentDto.fromEntity(item),
    );
    return new InvDecommissioningDocumentDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvDecommissioningDocumentDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningDocument con ID ${id} no encontrado`,
      );
    return InvDecommissioningDocumentDto.fromEntity(entity);
  }

  async findByEntity(
    entityCode: string,
  ): Promise<InvDecommissioningDocumentDto[]> {
    const entities = await this.repository.find({
      where: { entityCode },
      order: { documentDate: 'DESC' },
    });
    return entities.map((e) => InvDecommissioningDocumentDto.fromEntity(e));
  }

  async update(
    input: UpdateInvDecommissioningDocumentInput,
  ): Promise<InvDecommissioningDocumentDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvDecommissioningDocument con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvDecommissioningDocument;
    return InvDecommissioningDocumentDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
