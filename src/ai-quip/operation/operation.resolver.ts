import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OperationService } from './operation.service';
import { CreateOperationInput } from './dto/create-operation.input';
import { UpdateOperationInput } from './dto/update-operation.input';
import { OperationDto } from './dto/operation.dtos';
import { PaginateDTO } from '@ai-package/nest-common';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';
import { Operation } from './entities/operation.entity';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => OperationDto)
export class OperationResolver {
  constructor(
    private readonly service: OperationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => OperationPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('operation_list')
  async getOperations(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<OperationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => OperationDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('operation_create')
  async createOperation(
    @Args('createOperationInput')
    createOperationInput: CreateOperationInput,
  ): Promise<OperationDto> {
    return await this.service.createOperation(
      this.mapper.map(createOperationInput, CreateOperationInput, Operation),
    );
  }

  @Mutation(() => OperationDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('operation_update')
  async updateOperation(
    @Args('updateOperationInput')
    updateOperationInput: UpdateOperationInput,
  ): Promise<OperationDto> {
    return await this.service.updateOperation(
      this.mapper.map(updateOperationInput, UpdateOperationInput, Operation),
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('operation_delete')
  async removeOperation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.removeOperation(input);
  }
}
