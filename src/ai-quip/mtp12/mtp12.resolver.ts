import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Mtp12Dto } from './dto/mtp12.dto';
import { CreateMtp12Input } from './dto/create-mtp12.input';
import { UpdateMtp12Input } from './dto/update-mtp12.input';
import { PaginationMtp12Dto } from './dto/pagination-mtp12.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { Mtp12Service } from './mtp12.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Mtp12DtoPaginateOutDto } from './dto/mtp12dto-paginate-out.dto';

@Resolver(() => Mtp12Dto)
@UseGuards(PermissionsGuard)
export class Mtp12Resolver {
  constructor(private readonly service: Mtp12Service) {}

  @Mutation(() => Mtp12Dto)
  async createMtp12(@Args('input') input: CreateMtp12Input): Promise<Mtp12Dto> {
    return this.service.create(input);
  }

  @Query(() => Mtp12DtoPaginateOutDto)
  async mtp12Norms(
    @Args('args', { nullable: true }) args: PaginationMtp12Dto,
  ): Promise<Mtp12DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationMtp12Dto());
  }

  @Query(() => Mtp12Dto, { nullable: true })
  async mtp12Norm(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Mtp12Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => Mtp12Dto, { nullable: true })
  async mtp12NormByBrandModelAndService(
    @Args('brandModel') brandModel: string,
    @Args('serviceCode') serviceCode: string,
    @Args('date', { nullable: true }) date?: Date,
  ): Promise<Mtp12Dto | null> {
    return this.service.findByBrandModelAndService(
      brandModel,
      serviceCode,
      date,
    );
  }

  @Query(() => [Mtp12Dto])
  async mtp12ActiveNorms(
    @Args('brandModel') brandModel: string,
    @Args('date', { nullable: true }) date?: Date,
  ): Promise<Mtp12Dto[]> {
    return this.service.findActiveNorms(brandModel, date);
  }

  @Mutation(() => Mtp12Dto)
  async updateMtp12(@Args('input') input: UpdateMtp12Input): Promise<Mtp12Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteMtp12(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
