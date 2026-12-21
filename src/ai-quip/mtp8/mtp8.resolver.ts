import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp8Dto } from './dto/mtp8.dto';
import { CreateMtp8Input } from './dto/create-mtp8.input';
import { UpdateMtp8Input } from './dto/update-mtp8.input';
import { PaginationMtp8Dto } from './dto/pagination-mtp8.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp8Service } from './mtp8.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp8DtoPaginateOutDto } from './dto/mtp8dto-paginate-out.dto';

@Resolver(() => Mtp8Dto)
@UseGuards(PermissionsGuard)
export class Mtp8Resolver {
  constructor(private readonly service: Mtp8Service) {}

  @Mutation(() => Mtp8Dto)
  async createMtp8(@Args('input') input: CreateMtp8Input): Promise<Mtp8Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp8DtoPaginateOutDto)
  async mtp8SpareParts(
    @Args('args', { nullable: true }) args: PaginationMtp8Dto,
  ): Promise<Mtp8DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp8Dto());
  }

  @Query(() => Mtp8Dto, { nullable: true })
  async mtp8SparePart(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp8Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Mtp8Dto])
  async mtp8BySigla(@Args('sigla') sigla: string): Promise<Mtp8Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => [Mtp8Dto])
  async mtp8PendingBySupplyResponsible(
    @Args('supplyResponsible') supplyResponsible: string,
  ): Promise<Mtp8Dto[]> {
    return this.service.findPendingBySupplyResponsible(supplyResponsible);
  }

  @Mutation(() => Mtp8Dto)
  async updateMtp8(@Args('input') input: UpdateMtp8Input): Promise<Mtp8Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp8(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
