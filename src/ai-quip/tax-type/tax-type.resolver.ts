import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { TaxType } from './entities/tax-type.entity';
import { TaxTypeService } from './tax-type.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { TaxTypePaginationDtoOut } from './dto/pagination-tax-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { TaxTypeDto } from './dto/tax-type.dto';
import { CreateTaxTypeInput } from './dto/create-tax-type.input';
import { UpdateTaxTypeInput } from './dto/update-tax-type.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => TaxType)
export class TaxTypeResolver {
  constructor(
    private readonly service: TaxTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => TaxTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_type_list')
  async getTaxType(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<TaxTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => TaxType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_type_one')
  async findOneTaxType(
    @Args('id', { type: () => String }) id: string,
  ): Promise<TaxType> {
    return await this.service.findOne(id);
  }

  @Mutation(() => TaxTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_type_create')
  async createTaxType(
    @Args('createTaxType') input: CreateTaxTypeInput,
  ): Promise<TaxTypeDto> {
    return this.mapper.map(
      await this.service.createTaxType(input),
      TaxType,
      TaxTypeDto,
    );
  }

  @Mutation(() => TaxTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_type_update')
  async updateTaxType(
    @Args('updateTaxType') input: UpdateTaxTypeInput,
  ): Promise<TaxTypeDto> {
    return this.mapper.map(
      await this.service.updateTaxType(input),
      TaxType,
      TaxTypeDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tax_type_delete')
  async removeTaxType(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeTaxType(input);
    return true;
  }
}
