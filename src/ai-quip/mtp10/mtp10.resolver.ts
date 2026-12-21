import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp10Dto } from './dto/mtp10.dto';
import { CreateMtp10Input } from './dto/create-mtp10.input';
import { UpdateMtp10Input } from './dto/update-mtp10.input';
import { PaginationMtp10Dto } from './dto/pagination-mtp10.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp10Service } from './mtp10.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp10DtoPaginateOutDto } from './dto/mtp10dto-paginate-out.dto';

@Resolver(() => Mtp10Dto)
@UseGuards(PermissionsGuard)
export class Mtp10Resolver {
  constructor(private readonly service: Mtp10Service) {}

  @Mutation(() => Mtp10Dto)
  async createMtp10(@Args('input') input: CreateMtp10Input): Promise<Mtp10Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp10DtoPaginateOutDto)
  async mtp10Warnings(
    @Args('args', { nullable: true }) args: PaginationMtp10Dto,
  ): Promise<Mtp10DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp10Dto());
  }

  @Query(() => Mtp10Dto, { nullable: true })
  async mtp10Warning(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp10Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Mtp10Dto])
  async mtp10BySigla(@Args('sigla') sigla: string): Promise<Mtp10Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => [Mtp10Dto])
  async mtp10PendingWarnings(): Promise<Mtp10Dto[]> {
    return this.service.findPendingWarnings();
  }

  @Mutation(() => Mtp10Dto)
  async updateMtp10(@Args('input') input: UpdateMtp10Input): Promise<Mtp10Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp10(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
