import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { OilConsumptionTableService } from './oil-consumption-table.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { OilConsumptionTableDto } from './dto/oil-consumption-table.dto';
import { OilConsumptionRangeDto } from './dto/oil-consumption-range.dto';
import { CreateOilConsumptionRangeInput } from './dto/create-oil-consumption-range.input';
import { UpdateOilConsumptionRangeInput } from './dto/update-oil-consumption-range.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OilConsumptionTable)
export class OilConsumptionTableResolver {
  constructor(
    private readonly service: OilConsumptionTableService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => [OilConsumptionTableDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_list')
  async getOilConsumptionTables(): Promise<OilConsumptionTableDto[]> {
    const tables = await this.service.getTables();
    return this.mapper.mapArray(
      tables,
      OilConsumptionTable,
      OilConsumptionTableDto,
    );
  }

  @Mutation(() => OilConsumptionRangeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_create')
  async createOilConsumptionRange(
    @Args('input') input: CreateOilConsumptionRangeInput,
  ): Promise<OilConsumptionRangeDto> {
    const range = await this.service.createRange(input);
    return this.mapper.map(range, OilConsumptionRange, OilConsumptionRangeDto);
  }

  @Mutation(() => OilConsumptionRangeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_update')
  async updateOilConsumptionRange(
    @Args('input') input: UpdateOilConsumptionRangeInput,
  ): Promise<OilConsumptionRangeDto> {
    const range = await this.service.updateRange(input);
    return this.mapper.map(range, OilConsumptionRange, OilConsumptionRangeDto);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('oil_consumption_delete')
  async removeOilConsumptionRange(
    @Args('id', { type: () => String }) id: string,
  ): Promise<boolean> {
    await this.service.removeRange(id);
    return true;
  }
}
