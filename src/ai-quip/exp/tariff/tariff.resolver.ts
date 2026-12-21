import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TariffDto } from './dto/tariff.dto';
import { CreateTariffInput } from './dto/create-tariff.input';
import { UpdateTariffInput } from './dto/update-tariff.input';
import { PaginationTariffDto } from './dto/pagination-tariff.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { TariffService } from './tariff.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { TariffDtoPaginateOutDto } from './dto/tariffdto-paginate-out.dto';

@Resolver(() => TariffDto)
@UseGuards(PermissionsGuard)
export class TariffResolver {
  constructor(private readonly service: TariffService) {}

  @Mutation(() => TariffDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_create')
  async createTariff(
    @Args('input') input: CreateTariffInput,
  ): Promise<TariffDto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_list')
  async tariffRecords(
    @Args('args', { nullable: true }) args: PaginationTariffDto,
  ): Promise<TariffDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationTariffDto());
  }

  @Query(() => TariffDto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_list')
  async tariffRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<TariffDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [TariffDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_list')
  async tariffByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<TariffDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => TariffDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_update')
  async updateTariff(
    @Args('input') input: UpdateTariffInput,
  ): Promise<TariffDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tariff_delete')
  async deleteTariff(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
