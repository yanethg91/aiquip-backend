import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionTableService } from './oil-consumption-table.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilConsumptionTablePaginationDtoOut } from './dto/pagination-oil-consumption-table.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { OilConsumptionTableDto } from './dto/oil-consumption-table.dto';
import { CreateOilConsumptionTableInput } from './dto/create-oil-consumption-table.input';
import { UpdateOilConsumptionTableInput } from './dto/update-oil-consumption-table.input';
import { OilConsumptionRangeInput } from './dto/oil-consumption-range-input.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OilConsumptionTable)
export class OilConsumptionTableResolver {
  constructor(
    private readonly service: OilConsumptionTableService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => OilConsumptionTablePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_list')
  async getOilConsumptionTable(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<OilConsumptionTablePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => OilConsumptionTableDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_create')
  async createOilConsumptionTable(
    @Args('createOilConsumptionTable') input: CreateOilConsumptionTableInput,
  ): Promise<OilConsumptionTableDto> {
    return this.mapper.map(
      await this.service.createOilConsumptionTable(input),
      OilConsumptionTable,
      OilConsumptionTableDto,
    );
  }

  @Mutation(() => OilConsumptionTableDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_update')
  async updateOilConsumptionTable(
    @Args('updateOilConsumptionTable') input: UpdateOilConsumptionTableInput,
  ): Promise<OilConsumptionTableDto> {
    return this.mapper.map(
      await this.service.updateOilConsumptionTable(input),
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
    await this.service.removeOilConsumptionTable(input);
    return true;
  }

  @Mutation(() => OilConsumptionTableDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_update')
  async saveOilConsumptionRanges(
    @Args('tableId', { type: () => String }) tableId: string,
    @Args('ranges', { type: () => [OilConsumptionRangeInput] }) ranges: OilConsumptionRangeInput[],
  ): Promise<OilConsumptionTableDto> {
    const table = await this.service.saveOilConsumptionRanges(tableId, ranges);
    return this.mapper.map(table, OilConsumptionTable, OilConsumptionTableDto);
  }
}
