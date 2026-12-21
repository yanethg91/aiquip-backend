import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvDepreciation } from './entities/inv-depreciation.entity';
import { InvDepreciationDto } from './dto/inv-depreciation.dto';
import { CreateInvDepreciationInput } from './dto/create-inv-depreciation.input';
import { UpdateInvDepreciationInput } from './dto/update-inv-depreciation.input';
import { PaginationInvDepreciationDto } from './dto/pagination-inv-depreciation.dto';
import { InvDepreciationDtoPaginateOutDto } from './dto/invdepreciationdto-paginate-out.dto';

@Injectable()
export class InvDepreciationService {
  constructor(
    @InjectRepository(InvDepreciation)
    private readonly repository: Repository<InvDepreciation>,
  ) {}

  async create(input: CreateInvDepreciationInput): Promise<InvDepreciationDto> {
    const entity = this.repository.create(input as unknown as InvDepreciation);
    const saved = (await this.repository.save(entity)) as unknown as InvDepreciation;
    return InvDepreciationDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationInvDepreciationDto,
  ): Promise<InvDepreciationDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('idp');

    if (args.entityCode)
      qb.andWhere('idp.entityCode = :entityCode', {
        entityCode: args.entityCode,
      });
    if (args.sigla)
      qb.andWhere('idp.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    if (args.year) qb.andWhere('idp.year = :year', { year: args.year });

    qb.orderBy('idp.year', 'DESC')
      .addOrderBy('idp.sigla', 'ASC')
      .skip(args.skip)
      .take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => InvDepreciationDto.fromEntity(item));

    return new InvDepreciationDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<InvDepreciationDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`InvDepreciation con ID ${id} no encontrado`);
    return InvDepreciationDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<InvDepreciationDto[]> {
    const entities = await this.repository.find({
      where: { entityCode, year },
      order: { sigla: 'ASC' },
    });
    return entities.map((e) => InvDepreciationDto.fromEntity(e));
  }

  async update(input: UpdateInvDepreciationInput): Promise<InvDepreciationDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(
        `InvDepreciation con ID ${input.id} no encontrado`,
      );
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as InvDepreciation;
    return InvDepreciationDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
