import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import { CreateDowngradeComponentInput } from './dto/create-downgrade-component.input';
import { UpdateDowngradeComponentInput } from './dto/update-downgrade-component.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { DowngradeComponentDto } from './dto/downgrade-component.dto';
import { DowngradeComponentPaginationDtoOut } from './dto/pagination-downgrade-component.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => DowngradeComponent)
export class DowngradeComponentResolver {
  constructor(
    private readonly service: DowngradeComponentService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DowngradeComponentPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_list')
  async getDowngradeComponent(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DowngradeComponentPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => DowngradeComponentDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_create')
  async createDowngradeComponent(
    @Args('createDowngradeComponent')
    downgradeComponentInput: CreateDowngradeComponentInput,
  ): Promise<DowngradeComponentDto> {
    return this.mapper.map(
      await this.service.createDowngradeComponent(downgradeComponentInput),
      DowngradeComponent,
      DowngradeComponentDto,
    );
  }

  @Mutation(() => DowngradeComponentDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_update')
  async updateDowngradeComponent(
    @Args('updateDowngradeComponent')
    downgradeComponentInput: UpdateDowngradeComponentInput,
  ): Promise<DowngradeComponentDto> {
    return this.mapper.map(
      await this.service.updateDowngradeComponent(downgradeComponentInput),
      DowngradeComponent,
      DowngradeComponentDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('downgrade_component_delete')
  async removeDowngradeComponent(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
