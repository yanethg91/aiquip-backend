import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RepairCoeff } from './entities/repair-coeff.entity';
import { RepairCoeffService } from './repair-coeff.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { RepairCoeffPaginationDtoOut } from './dto/pagination-repair-coeff.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { RepairCoeffDto } from './dto/repair-coeff.dto';
import { CreateRepairCoeffInput } from './dto/create-repair-coeff.input';
import { UpdateRepairCoeffInput } from './dto/update-repair-coeff.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => RepairCoeff)
export class RepairCoeffResolver {
  constructor(
    private readonly service: RepairCoeffService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => RepairCoeffPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_coeff_list')
  async getRepairCoeff(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<RepairCoeffPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => RepairCoeff)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_coeff_one')
  async findOneRepairCoeff(
    @Args('id', { type: () => String }) id: string,
  ): Promise<RepairCoeff> {
    return await this.service.findOne(id);
  }

  @Mutation(() => RepairCoeffDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_coeff_create')
  async createRepairCoeff(
    @Args('createRepairCoeff') input: CreateRepairCoeffInput,
  ): Promise<RepairCoeffDto> {
    return this.mapper.map(
      await this.service.createRepairCoeff(input),
      RepairCoeff,
      RepairCoeffDto,
    );
  }

  @Mutation(() => RepairCoeffDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_coeff_update')
  async updateRepairCoeff(
    @Args('updateRepairCoeff') input: UpdateRepairCoeffInput,
  ): Promise<RepairCoeffDto> {
    return this.mapper.map(
      await this.service.updateRepairCoeff(input),
      RepairCoeff,
      RepairCoeffDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('repair_coeff_delete')
  async removeRepairCoeff(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeRepairCoeff(input);
    return true;
  }
}
