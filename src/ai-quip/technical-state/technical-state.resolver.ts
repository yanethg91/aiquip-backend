import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { TechnicalState } from './entities/technical-state.entity';
import { CreateTechnicalStateInput } from './dto/create-technical-state.input';
import { UpdateTechnicalStateInput } from './dto/update-technical-state.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { TechnicalStatePaginationDtoOut } from './dto/pagination-techical-state.dto';
import { TechnicalStateDto } from './dto/technical-states.dto';
import { TechnicalStateService } from './technical-state.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => TechnicalState)
export class TechnicalStateResolver {
  constructor(
    private readonly service: TechnicalStateService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => TechnicalStatePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('technical_state_list')
  async getTechnicalState(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<TechnicalStatePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => TechnicalState, { name: 'technicalstate' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.technicalstateService.findOne(id);
  //}

  @Mutation(() => TechnicalStateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('technical_state_create')
  async createTechnicalState(
    @Args('createTechnicalState')
    technicalstateInput: CreateTechnicalStateInput,
  ): Promise<TechnicalStateDto> {
    return this.mapper.map(
      await this.service.createTechnicalState(technicalstateInput),
      TechnicalState,
      TechnicalStateDto,
    );
  }

  @Mutation(() => TechnicalStateDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('technical_state_update')
  async updateTechnicalState(
    @Args('updateTechnicalState')
    technicalstateInput: UpdateTechnicalStateInput,
  ): Promise<TechnicalStateDto> {
    return this.mapper.map(
      await this.service.updateTechnicalState(technicalstateInput),
      TechnicalState,
      TechnicalStateDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('technical_state_delete')
  async removeTechnicalState(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
