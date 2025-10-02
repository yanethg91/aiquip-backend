import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DowngradeComponentStateService } from './downgrade-component-state.service';
import { DowngradeComponentState } from './entities/downgrade-component-state.entity';
import { CreateDowngradeComponentStateInput } from './dto/create-downgrade-component-state.input';
import { UpdateDowngradeComponentStateInput } from './dto/update-downgrade-component-state.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { DowngradeComponentStateDto } from './dto/downgrade-component-state.dto';
import { DowngradeComponentStatePaginationDtoOut } from './dto/pagination-downgrade-component-state.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => DowngradeComponentState)
export class DowngradeComponentStateResolver {
  constructor(
    private readonly service: DowngradeComponentStateService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DowngradeComponentStatePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_state_list')
  async getDowngradeComponentState(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DowngradeComponentStatePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => DowngradeComponentStateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_state_create')
  async createDowngradeComponentState(
    @Args('createDowngradeComponentState')
    downgradeComponentStateInput: CreateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentStateDto> {
    return this.mapper.map(
      await this.service.createDowngradeComponentState(
        downgradeComponentStateInput,
      ),
      DowngradeComponentState,
      DowngradeComponentStateDto,
    );
  }

  @Mutation(() => DowngradeComponentStateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_state_update')
  async updateDowngradeComponentState(
    @Args('updateDowngradeComponentState')
    downgradeComponentStateInput: UpdateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentStateDto> {
    return this.mapper.map(
      await this.service.updateDowngradeComponentState(
        downgradeComponentStateInput,
      ),
      DowngradeComponentState,
      DowngradeComponentStateDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_state_delete')
  async removeDowngradeComponentState(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
