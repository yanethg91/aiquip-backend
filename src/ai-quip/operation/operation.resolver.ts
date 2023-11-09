import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OperationService } from './operation.service';
import { CreateOperationInput } from './dto/create-operation.input';
import { UpdateOperationInput } from './dto/update-operation.input';
import { OperationDto } from './dto/operatiom.dtos';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';

@Resolver(() => OperationDto)
export class OperationResolver {
  constructor(
    private readonly operationService: OperationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Mutation(() => OperationDto, { name: 'createOperation' })
  async createOperation(
    @Args('createOperationInput')
    createOperationInput: CreateOperationInput,
  ) {
    return this.operationService.create(createOperationInput);
  }

  @Query(() => OperationPaginationDtoOut)
  async getModel(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<OperationPaginationDtoOut> {
    return await this.operationService.findAllPagination(pagination);
  }

  @Mutation(() => OperationDto, { name: 'updateOperation' })
  async updateOperation(
    @Args('updateOperationInput')
    updateOperationInput: UpdateOperationInput,
  ) {
    return this.operationService.update(
      updateOperationInput.id,
      updateOperationInput,
    );
  }

  @Mutation(() => Boolean)
  async removeOperation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.operationService.remove(input);
    return true;
  }
}
