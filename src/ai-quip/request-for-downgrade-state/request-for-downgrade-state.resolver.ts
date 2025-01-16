import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { RequestForDowngradeStateService } from './request-for-downgrade-state.service';
import { RequestForDowngradeState } from './entities/request-for-downgrade-state.entity';
import { CreateRequestForDowngradeStateInput } from './dto/create-request-for-downgrade-state.input';
import { UpdateRequestForDowngradeStateInput } from './dto/update-request-for-downgrade-state.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { RequestForDowngradeStatePaginationDtoOut } from './dto/pagination-request-for-downgrade-state.dto';
import { RequestForDowngradeStateDto } from './dto/request-for-downgrade-state.dto';

@Resolver(() => RequestForDowngradeState)
export class RequestForDowngradeStateResolver {
  constructor(
    private readonly requestForDowngradeStateService: RequestForDowngradeStateService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  //FindAllPagination
  @Query(() => RequestForDowngradeStatePaginationDtoOut)
  async getRequestForDowngradeState(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<RequestForDowngradeStatePaginationDtoOut> {
    return await this.requestForDowngradeStateService.findAllPagination(
      pagination,
    );
  }

  //FindOneById
  @Query(() => RequestForDowngradeState, {
    name: 'findRequestForDowngradeStateById',
  })
  async findOneById(@Args('id', { type: () => String }) id: string) {
    const equipment = await this.requestForDowngradeStateService.findOne(id);
    console.log(equipment);
    return await this.requestForDowngradeStateService.findOne(id);
  }

  //FindByName
  @Query(() => RequestForDowngradeState, {
    name: 'findRequestForDowngradeStateByName',
  })
  async findRequestForDowngradeStateByName(
    @Args('name', { type: () => String }) name: string,
  ) {
    const requestForDowngradeState =
      await this.requestForDowngradeStateService.findByName(name);
    if (!requestForDowngradeState) {
      throw new Error('Estado de solicitud de baja no encontrado');
    }
    return requestForDowngradeState;
  }

  //Create
  @Mutation(() => RequestForDowngradeStateDto)
  async createRequestForDowngradeState(
    @Args('createRequestForDowngradeState')
    createRequestForDowngradeStateInput: CreateRequestForDowngradeStateInput,
  ): Promise<RequestForDowngradeStateDto> {
    return this.mapper.map(
      await this.requestForDowngradeStateService.createRequestForDowngradeState(
        createRequestForDowngradeStateInput,
      ),
      RequestForDowngradeState,
      RequestForDowngradeStateDto,
    );
  }

  //Update
  @Mutation(() => RequestForDowngradeStateDto)
  async updateRequestForDowngradeState(
    @Args('updateRequestForDowngradeState')
    updateRequestForDowngradeStateInput: UpdateRequestForDowngradeStateInput,
  ): Promise<RequestForDowngradeStateDto> {
    return this.mapper.map(
      await this.requestForDowngradeStateService.updateRequestForDowngradeState(
        updateRequestForDowngradeStateInput,
      ),
      RequestForDowngradeState,
      RequestForDowngradeStateDto,
    );
  }

  @Mutation(() => Boolean)
  async removeRequestForDowngradeState(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.requestForDowngradeStateService.remove(input);
  }
}
