import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp13Dto } from './dto/mtp13.dto';
import { CreateMtp13Input } from './dto/create-mtp13.input';
import { UpdateMtp13Input } from './dto/update-mtp13.input';
import { PaginationMtp13Dto } from './dto/pagination-mtp13.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp13Service } from './mtp13.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp13DtoPaginateOutDto } from './dto/mtp13dto-paginate-out.dto';

@Resolver(() => Mtp13Dto)
@UseGuards(PermissionsGuard)
export class Mtp13Resolver {
  constructor(private readonly service: Mtp13Service) {}

  @Mutation(() => Mtp13Dto)
  async createMtp13(@Args('input') input: CreateMtp13Input): Promise<Mtp13Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp13DtoPaginateOutDto)
  async mtp13Records(
    @Args('args', { nullable: true }) args: PaginationMtp13Dto,
  ): Promise<Mtp13DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp13Dto());
  }

  @Query(() => Mtp13Dto, { nullable: true })
  async mtp13Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp13Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Mtp13Dto])
  async mtp13BySigla(@Args('sigla') sigla: string): Promise<Mtp13Dto[]> {
    return this.service.findBySigla(sigla);
  }

  @Query(() => [Mtp13Dto])
  async mtp13InstalledBySigla(
    @Args('sigla') sigla: string,
  ): Promise<Mtp13Dto[]> {
    return this.service.findInstalledBySigla(sigla);
  }

  @Mutation(() => Mtp13Dto)
  async updateMtp13(@Args('input') input: UpdateMtp13Input): Promise<Mtp13Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp13(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
