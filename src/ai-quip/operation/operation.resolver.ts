import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OperationService } from './operation.service';
import { CreateOperationInput } from './dto/create-operation.input';
import { UpdateOperationInput } from './dto/update-operation.input';
import { OperationDto } from './dto/operation.dtos';
import { PaginateDTO } from '@ai-package/nest-common';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';
import { Operation } from './entities/operation.entity';

@Resolver(() => OperationDto)
export class OperationResolver {
  constructor(private readonly operationService: OperationService) {}

  @Mutation(() => OperationDto, { name: 'createOperation' })
  async createOperation(
    @Args('createOperationInput')
    createOperationInput: CreateOperationInput,
  ): Promise<Operation> {
    return await this.operationService.create(createOperationInput);
  }

  @Query(() => OperationPaginationDtoOut)
  async getOperations(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<OperationPaginationDtoOut> {
    return await this.operationService.findAllPagination(pagination);
  }

  @Mutation(() => OperationDto, { name: 'updateOperation' })
  async updateOperation(
    @Args('updateOperationInput')
    updateOperationInput: UpdateOperationInput,
  ): Promise<Operation> {
    return await this.operationService.update(updateOperationInput);
  }

  @Mutation(() => Boolean)
  async removeOperation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.operationService.remove(input);
  }
}
