import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MachineryType } from './entities/machinery-type.entity';
import { MachineryTypeService } from './machinery-type.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { MachineryTypePaginationDtoOut } from './dto/pagination-machinary-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { MachineryTypeDto } from './dto/machinery-type.dto';
import { CreateMachineryTypeInput } from './dto/create-machinery-type.input';
import { UpdateMachineryTypeInput } from './dto/update-machinery-type.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => MachineryType)
export class MachineryTypeResolver {
  constructor(
    private readonly service: MachineryTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => MachineryTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('machinery_type_list')
  async getMachineryType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<MachineryTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => MachineryTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('machinery_type_create')
  async createMachineryType(
    @Args('createMachineryType')
    machineryTypeInput: CreateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.service.createMachineryType(
      this.mapper.map(
        machineryTypeInput,
        CreateMachineryTypeInput,
        MachineryType,
      ),
    );
  }

  @Mutation(() => MachineryType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('machinery_type_update')
  async updateMachineryType(
    @Args('updateMachineryType')
    machineryTypeInput: UpdateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.service.updateMachineryType(
      this.mapper.map(
        machineryTypeInput,
        UpdateMachineryTypeInput,
        MachineryType,
      ),
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('machinery_type_delete')
  async removeMachineryType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
