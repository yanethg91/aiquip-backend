import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvTechnicalSheetDto } from './dto/inv-technical-sheet.dto';
import { CreateInvTechnicalSheetInput } from './dto/create-inv-technical-sheet.input';
import { UpdateInvTechnicalSheetInput } from './dto/update-inv-technical-sheet.input';
import { PaginationInvTechnicalSheetDto } from './dto/pagination-inv-technical-sheet.dto';
import { InvTechnicalSheetDtoPaginateOutDto } from './dto/invtechnicalsheetdto-paginate-out.dto';

@Injectable()
export class InvTechnicalSheetService {
  constructor(
    @InjectRepository(InvTechnicalSheet)
    private readonly repository: Repository<InvTechnicalSheet>,
  ) {}

  async create(
    input: CreateInvTechnicalSheetInput,
  ): Promise<InvTechnicalSheetDto> {
    const entity = this.repository.create(
      input as unknown as InvTechnicalSheet,
    );
    const saved = (await this.repository.save(entity)) as unknown as InvTechnicalSheet;
    return InvTechnicalSheetDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvTechnicalSheetDto,
  ): Promise<InvTechnicalSheetDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('its');

    if (args.entityCode)
      qb.andWhere('its.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('its.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });

    qb.orderBy('its.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => InvTechnicalSheetDto.fromEntity(item));

    return new InvTechnicalSheetDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvTechnicalSheetDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(
        `InvTechnicalSheet con ID ${id} no encontrado`,
      );
    return InvTechnicalSheetDto.fromEntity(entity);
  }

  async findBySigla(sigla: string): Promise<InvTechnicalSheetDto> {
    const entity = await this.repository.findOne({ where: { sigla } });
    if (!entity)
      throw new NotFoundException(
        `InvTechnicalSheet con sigla ${sigla} no encontrado`,
      );
    return InvTechnicalSheetDto.fromEntity(entity);
  }

  async update(
    input: UpdateInvTechnicalSheetInput,
  ): Promise<InvTechnicalSheetDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvTechnicalSheet con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvTechnicalSheet;
    return InvTechnicalSheetDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
