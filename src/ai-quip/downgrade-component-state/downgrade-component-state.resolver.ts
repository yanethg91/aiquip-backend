import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DowngradeComponentStateService } from './downgrade-component-state.service';
import { DowngradeComponentState } from './entities/downgrade-component-state.entity';
import { CreateDowngradeComponentStateInput } from './dto/create-downgrade-component-state.input';
import { UpdateDowngradeComponentStateInput } from './dto/update-downgrade-component-state.input';
import { PaginateDTO } from '@ai-package/nestjs-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { DowngradeComponentStateDto } from './dto/downgrade-component-state.dto';
import { DowngradeComponentStatePaginationDtoOut } from './dto/pagination-downgrade-component-state.dto';

@Resolver(() => DowngradeComponentState)
export class DowngradeComponentStateResolver {
  constructor(
    private readonly service: DowngradeComponentStateService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DowngradeComponentStatePaginationDtoOut)
  async getDowngradeComponentState(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DowngradeComponentStatePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => DowngradeComponentState, { name: 'downgradecomponentstate' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.downgradecomponentstateService.findOne(id);
  //}

  @Mutation(() => DowngradeComponentStateDto)
  async createDowngradeComponentState(
    @Args('createDowngradeComponentState')
    downgradecomponentstateInput: CreateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentStateDto> {
    return this.mapper.map(
      await this.service.createDowngradeComponentState(
        downgradecomponentstateInput,
      ),
      DowngradeComponentState,
      DowngradeComponentStateDto,
    );
  }

  @Mutation(() => DowngradeComponentStateDto)
  async updateDowngradeComponentState(
    @Args('updateDowngradeComponentState')
    downgradecomponentstateInput: UpdateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentStateDto> {
    return this.mapper.map(
      await this.service.updateDowngradeComponentState(
        downgradecomponentstateInput,
      ),
      DowngradeComponentState,
      DowngradeComponentStateDto,
    );
  }

  @Mutation(() => Boolean)
  async removeDowngradeComponentState(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
