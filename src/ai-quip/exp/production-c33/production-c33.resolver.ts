import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ProductionC33Dto } from './dto/production-c33.dto';
import { CreateProductionC33Input } from './dto/create-production-c33.input';
import { UpdateProductionC33Input } from './dto/update-production-c33.input';
import { PaginationProductionC33Dto } from './dto/pagination-production-c33.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { ProductionC33Service } from './production-c33.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { ProductionC33DtoPaginateOutDto } from './dto/productionc33dto-paginate-out.dto';

@Resolver(() => ProductionC33Dto)
@UseGuards(PermissionsGuard)
export class ProductionC33Resolver {
  constructor(private readonly service: ProductionC33Service) {}

  @Mutation(() => ProductionC33Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_create')
  async createProductionC33(
    @Args('input') input: CreateProductionC33Input,
  ): Promise<ProductionC33Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_list')
  async productionC33Records(
    @Args('args', { nullable: true }) args: PaginationProductionC33Dto,
  ): Promise<ProductionC33DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationProductionC33Dto());
  }

  @Query(() => ProductionC33Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_list')
  async productionC33Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<ProductionC33Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [ProductionC33Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_list')
  async productionC33ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<ProductionC33Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => ProductionC33Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_update')
  async updateProductionC33(
    @Args('input') input: UpdateProductionC33Input,
  ): Promise<ProductionC33Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('production_c33_delete')
  async deleteProductionC33(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
