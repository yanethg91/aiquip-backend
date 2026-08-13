import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GreaseType } from './entities/grease-type.entity';
import { GreaseTypeService } from './grease-type.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { GreaseTypePaginationDtoOut } from './dto/pagination-grease-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { GreaseTypeDto } from './dto/grease-type.dto';
import { CreateGreaseTypeInput } from './dto/create-grease-type.input';
import { UpdateGreaseTypeInput } from './dto/update-grease-type.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => GreaseType)
export class GreaseTypeResolver {
  constructor(
    private readonly service: GreaseTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => GreaseTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_type_list')
  async getGreaseType(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<GreaseTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => GreaseType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_type_one')
  async findOneGreaseType(
    @Args('id', { type: () => String }) id: string,
  ): Promise<GreaseType> {
    return await this.service.findOne(id);
  }

  @Mutation(() => GreaseTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_type_create')
  async createGreaseType(
    @Args('createGreaseType') input: CreateGreaseTypeInput,
  ): Promise<GreaseTypeDto> {
    return this.mapper.map(
      await this.service.createGreaseType(input),
      GreaseType,
      GreaseTypeDto,
    );
  }

  @Mutation(() => GreaseTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_type_update')
  async updateGreaseType(
    @Args('updateGreaseType') input: UpdateGreaseTypeInput,
  ): Promise<GreaseTypeDto> {
    return this.mapper.map(
      await this.service.updateGreaseType(input),
      GreaseType,
      GreaseTypeDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_type_delete')
  async removeGreaseType(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeGreaseType(input);
    return true;
  }
}
