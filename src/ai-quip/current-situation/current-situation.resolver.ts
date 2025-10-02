import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CurrentSituationService } from './current-situation.service';
import { CurrentSituation } from './entities/current-situation.entity';
import { CreateCurrentSituationInput } from './dto/create-current-situation.input';
import { UpdateCurrentSituationInput } from './dto/update-current-situation.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { CurrentSituationDto } from './dto/current-situation.dto';
import { CurrentSituationPaginationDtoOut } from './dto/pagination-current-situation.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => CurrentSituation)
export class CurrentSituationResolver {
  constructor(
    private readonly service: CurrentSituationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => CurrentSituationPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_list')
  async getCurrentSituation(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<CurrentSituationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => CurrentSituationEntity, { name: 'currentsituation' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.currentsituationService.findOne(id);
  //}

  @Mutation(() => CurrentSituationDto)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_create')
  async createCurrentSituation(
    @Args('createCurrentSituation')
    currentsituationInput: CreateCurrentSituationInput,
  ): Promise<CurrentSituationDto> {
    return this.mapper.map(
      await this.service.createCurrentSituation(currentsituationInput),
      CurrentSituation,
      CurrentSituationDto,
    );
  }

  @Mutation(() => CurrentSituationDto)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_update')
  async updateCurrentSituation(
    @Args('updateCurrentSituation')
    currentsituationInput: UpdateCurrentSituationInput,
  ): Promise<CurrentSituationDto> {
    return this.mapper.map(
      await this.service.updateCurrentSituation(currentsituationInput),
      CurrentSituation,
      CurrentSituationDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_delete')
  async removeCurrentSituation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
