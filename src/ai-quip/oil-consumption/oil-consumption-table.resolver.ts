import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionTableService } from './oil-consumption-table.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilConsumptionTablePaginationDtoOut } from './dto/paginate-oil-consumption-table.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { OilConsumptionTableDto } from './dto/oil-consumption-table.dto';
import { CreateOilConsumptionTableInput } from './dto/create-oil-consumption-table.input';
import { UpdateOilConsumptionTableInput } from './dto/update-oil-consumption-table.input';
import { SaveRangesInput } from './dto/save-ranges.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OilConsumptionTable)
export class OilConsumptionTableResolver {
  constructor(
    private readonly service: OilConsumptionTableService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  // --- CRUD estándar ---

  @Query(() => OilConsumptionTablePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_list')
  async getOilConsumptionTable(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<OilConsumptionTablePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => OilConsumptionTable)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_one')
  async findOneOilConsumptionTable(
    @Args('id', { type: () => String }) id: string,
  ): Promise<OilConsumptionTable> {
    return await this.service.findOne(id);
  }

  @Mutation(() => OilConsumptionTableDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_create')
  async createOilConsumptionTable(
    @Args('createOilConsumptionTable')
    input: CreateOilConsumptionTableInput,
  ): Promise<OilConsumptionTableDto> {
    return this.mapper.map(
      await this.service.create(input),
      OilConsumptionTable,
      OilConsumptionTableDto,
    );
  }

  @Mutation(() => OilConsumptionTableDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_update')
  async updateOilConsumptionTable(
    @Args('updateOilConsumptionTable')
    input: UpdateOilConsumptionTableInput,
  ): Promise<OilConsumptionTableDto> {
    return this.mapper.map(
      await this.service.update(input),
      OilConsumptionTable,
      OilConsumptionTableDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_delete')
  async removeOilConsumptionTable(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }

  // --- Operación especial: guardar rangos ---

  @Mutation(() => OilConsumptionTable)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_ranges')
  async saveOilConsumptionRanges(
    @Args('saveRangesInput') input: SaveRangesInput,
  ): Promise<OilConsumptionTable> {
    return await this.service.saveRanges(input);
  }
}
