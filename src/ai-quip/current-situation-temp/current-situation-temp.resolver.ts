/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CurrentSituationTempService } from './current-situation-temp.service';
import { CurrentSituationTemp } from './entities/current-situation-temp.entity';
import { CreateCurrentSituationTempInput } from './dto/create-current-situation-temp.input';
import { UpdateCurrentSituationTempInput } from './dto/update-current-situation-temp.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => CurrentSituationTemp)
export class CurrentSituationTempResolver {
  constructor(
    private readonly currentSituationTempService: CurrentSituationTempService,
  ) {}

  @Mutation(() => CurrentSituationTemp)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_temp_create')
  createCurrentSituationTemp(
    @Args('createCurrentSituationTempInput')
    createCurrentSituationTempInput: CreateCurrentSituationTempInput,
  ) {
    return this.currentSituationTempService.create(
      createCurrentSituationTempInput,
    );
  }

  @Query(() => [CurrentSituationTemp], { name: 'currentSituationTemp' })
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_temp_list')
  findAll() {
    return this.currentSituationTempService.findAll();
  }

  @Query(() => CurrentSituationTemp, { name: 'currentSituationTemp' })
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_temp_list')
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.currentSituationTempService.findOne(id);
  }

  @Mutation(() => CurrentSituationTemp)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_temp_update')
  updateCurrentSituationTemp(
    @Args('updateCurrentSituationTempInput')
    updateCurrentSituationTempInput: UpdateCurrentSituationTempInput,
  ) {
    return this.currentSituationTempService.update(
      updateCurrentSituationTempInput.id,
      updateCurrentSituationTempInput,
    );
  }

  @Mutation(() => CurrentSituationTemp)
  @UseGuards(PermissionsGuard)
  @Permissions('current_situation_temp_delete')
  removeCurrentSituationTemp(@Args('id', { type: () => Int }) id: number) {
    return this.currentSituationTempService.remove(id);
  }
}
