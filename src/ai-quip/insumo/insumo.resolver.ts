import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Insumo } from './entities/insumo.entity';
import { InsumoPrice } from './entities/insumo-price.entity';
import { InsumoService } from './insumo.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { InsumoPaginationDtoOut } from './dto/pagination-insumo.dto';
import { InsumoDto } from './dto/insumo.dto';
import { InsumoPriceDto } from './dto/insumo-price.dto';
import { UpdateInsumoInput } from './dto/update-insumo.input';
import { CreateInsumoPriceInput } from './dto/create-insumo-price.input';
import { CreateInsumosBatchInput } from './dto/create-insumos-batch.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Insumo)
export class InsumoResolver {
  constructor(
    private readonly service: InsumoService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => InsumoPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_list')
  async getInsumo(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<InsumoPaginationDtoOut> {
    const result = await this.service.findAllPagination(pagination);
    return {
      ...result,
      items: this.mapper.mapArray(result.items, Insumo, InsumoDto),
    };
  }

  @Mutation(() => [InsumoDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_create')
  async createInsumosFromNomenclators(
    @Args('input') input: CreateInsumosBatchInput,
  ): Promise<InsumoDto[]> {
    const insumos = await this.service.createInsumosFromNomenclators(input);
    return this.mapper.mapArray(insumos, Insumo, InsumoDto);
  }

  @Mutation(() => InsumoDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_update')
  async updateInsumo(
    @Args('updateInsumo') input: UpdateInsumoInput,
  ): Promise<InsumoDto> {
    return this.mapper.map(
      await this.service.updateInsumo(input),
      Insumo,
      InsumoDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_delete')
  async removeInsumo(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<boolean> {
    await this.service.removeInsumo(ids);
    return true;
  }

  @Mutation(() => InsumoPriceDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_update')
  async addInsumoPrice(
    @Args('input') input: CreateInsumoPriceInput,
  ): Promise<InsumoPriceDto> {
    const price = await this.service.addPrice(input);
    return this.mapper.map(price, InsumoPrice, InsumoPriceDto);
  }

  @Query(() => [InsumoPriceDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_list')
  async getInsumoPrices(
    @Args('insumoId', { type: () => String }) insumoId: string,
  ): Promise<InsumoPriceDto[]> {
    const prices = await this.service.getPrices(insumoId);
    return this.mapper.mapArray(prices, InsumoPrice, InsumoPriceDto);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('insumo_delete')
  async removeInsumoPrice(
    @Args('id', { type: () => String }) id: string,
  ): Promise<boolean> {
    await this.service.removePrice(id);
    return true;
  }
}
