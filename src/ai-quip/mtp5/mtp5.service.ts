import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Mtp5Aggregate } from './entities/mtp5.entity';
import { Mtp5Dto } from './dto/mtp5.dto';
import { CreateMtp5Input } from './dto/create-mtp5.input';
import { UpdateMtp5Input } from './dto/update-mtp5.input';
import { PaginationMtp5Dto } from './dto/pagination-mtp5.dto';
import { Mtp5DtoPaginateOutDto } from './dto/mtp5dto-paginate-out.dto';

@Injectable()
export class Mtp5Service {
  constructor(
    @InjectRepository(Mtp5Aggregate)
    private readonly repository: Repository<Mtp5Aggregate>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(input: CreateMtp5Input): Promise<Mtp5Dto> {
    const entity = this.repository.create({
      sigla: input.sigla,
      mainMotor: input.mainMotor
        ? {
            ...input.mainMotor,
            installationDate: new Date(input.mainMotor.installationDate),
          }
        : null,
      motorSubstitutions: input.motorSubstitutions?.map((s) => ({
        previousMotor: {
          ...s.previousMotor,
          installationDate: new Date(s.previousMotor.installationDate),
        },
        newMotor: {
          ...s.newMotor,
          installationDate: new Date(s.newMotor.installationDate),
        },
        substitutionDate: new Date(s.substitutionDate),
        reason: s.reason,
      })),
      majorAggregates: input.majorAggregates?.map((a) => ({
        ...a,
        installationDate: new Date(a.installationDate),
      })),
      accessories: input.accessories?.map((a) => ({
        ...a,
        installationDate: new Date(a.installationDate),
      })),
    } as any);
    const saved = (await this.repository.save(entity)) as unknown as Mtp5Aggregate;
    return this.mapper.map(saved, Mtp5Aggregate, Mtp5Dto);
  }

  async findAll(args: PaginationMtp5Dto): Promise<Mtp5DtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('mtp5');

    if (args.sigla) {
      qb.andWhere('mtp5.sigla ILIKE :sigla', { sigla: `%${args.sigla}%` });
    }

    qb.orderBy('mtp5.sigla', 'ASC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = this.mapper.mapArray(items, Mtp5Aggregate, Mtp5Dto);

    return new Mtp5DtoPaginateOutDto(dtoItems, total, args.page, args.limit);
  }

  async findById(id: string): Promise<Mtp5Dto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`MTP-5 con ID ${id} no encontrado`);
    return this.mapper.map(entity, Mtp5Aggregate, Mtp5Dto);
  }

  async findBySigla(sigla: string): Promise<Mtp5Dto | null> {
    const entity = await this.repository.findOne({ where: { sigla } });
    if (!entity) return null;
    return this.mapper.map(entity, Mtp5Aggregate, Mtp5Dto);
  }

  async update(input: UpdateMtp5Input): Promise<Mtp5Dto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`MTP-5 con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as Mtp5Aggregate;
    return this.mapper.map(saved, Mtp5Aggregate, Mtp5Dto);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
