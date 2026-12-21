import { Args, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp42Dto } from './dto/mtp4-2.dto';
import { CreateMtp42Input } from './dto/create-mtp4-2.input';
import { UpdateMtp42Input } from './dto/update-mtp4-2.input';
import { PaginationMtp42Dto } from './dto/pagination-mtp4-2.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp42Service } from './mtp4-2.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp42DtoPaginateOutDto } from './dto/mtp42dto-paginate-out.dto';

@Resolver(() => Mtp42Dto)
@UseGuards(PermissionsGuard)
export class Mtp42Resolver {
  constructor(private readonly service: Mtp42Service) {}

  @Mutation(() => Mtp42Dto)
  async createMtp42(@Args('input') input: CreateMtp42Input): Promise<Mtp42Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp42DtoPaginateOutDto)
  async mtp42Records(
    @Args('args', { nullable: true }) args: PaginationMtp42Dto,
  ): Promise<Mtp42DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp42Dto());
  }

  @Query(() => Mtp42Dto, { nullable: true })
  async mtp42Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp42Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp42Dto, { nullable: true })
  async mtp42BySigla(@Args('sigla') sigla: string): Promise<Mtp42Dto | null> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => Int)
  async mtp42TheoreticalConsumption(
    @Args('sigla') sigla: string,
    @Args('date', { nullable: true }) date?: Date,
  ): Promise<number> {
    return this.service.getTheoreticalConsumption(sigla, date);
  }

  @Mutation(() => Mtp42Dto)
  async updateMtp42(@Args('input') input: UpdateMtp42Input): Promise<Mtp42Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp42(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
