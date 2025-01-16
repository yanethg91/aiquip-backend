import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { TransferDowngradeTypeService } from './transfer-downgrade-type.service';
import { TransferDowngradeType } from './entities/transfer-downgrade-type.entity';
import { CreateTransferDowngradeTypeInput } from './dto/create-transfer-downgrade-type.input';
import { UpdateTransferDowngradeTypeInput } from './dto/update-transfer-downgrade-type.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { TransferDowngradeTypePaginationDtoOut } from './dto/pagination-transfer-downgrade-type.dto';
import { TransferDowngradeTypeDto } from './dto/transfer-downgrade-type.dto';

@Resolver(() => TransferDowngradeType)
export class TransferDowngradeTypeResolver {
  constructor(
    private readonly transferDowngradeTypeService: TransferDowngradeTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  //FindAllPagination
  @Query(() => TransferDowngradeTypePaginationDtoOut)
  async getTransferDowngradeType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<TransferDowngradeTypePaginationDtoOut> {
    return await this.transferDowngradeTypeService.findAllPagination(
      pagination,
    );
  }

  //FindOneById
  @Query(() => TransferDowngradeType, {
    name: 'findTransferDowngradeTypeById',
  })
  async findOneById(@Args('id', { type: () => String }) id: string) {
    const equipment = await this.transferDowngradeTypeService.findOne(id);
    console.log(equipment);
    return await this.transferDowngradeTypeService.findOne(id);
  }

  //FindByName
  @Query(() => TransferDowngradeType, {
    name: 'findTransferDowngradeTypeByName',
  })
  async findTransferDowngradeTypeByName(
    @Args('name', { type: () => String }) name: string,
  ) {
    const transferDowngradeType =
      await this.transferDowngradeTypeService.findByName(name);
    if (!transferDowngradeType) {
      throw new Error('Tipo de solicitud de baja por traslado no encontrado');
    }
    return transferDowngradeType;
  }

  //Create
  @Mutation(() => TransferDowngradeTypeDto)
  async createTransferDowngradeType(
    @Args('createTransferDowngradeType')
    createTransferDowngradeTypeInput: CreateTransferDowngradeTypeInput,
  ): Promise<TransferDowngradeTypeDto> {
    return this.mapper.map(
      await this.transferDowngradeTypeService.createTransferDowngradeType(
        createTransferDowngradeTypeInput,
      ),
      TransferDowngradeType,
      TransferDowngradeTypeDto,
    );
  }

  //Update
  @Mutation(() => TransferDowngradeTypeDto)
  async updateTransferDowngradeType(
    @Args('updateTransferDowngradeType')
    updateTransferDowngradeTypeInput: UpdateTransferDowngradeTypeInput,
  ): Promise<TransferDowngradeTypeDto> {
    return this.mapper.map(
      await this.transferDowngradeTypeService.updateTransferDowngradeType(
        updateTransferDowngradeTypeInput,
      ),
      TransferDowngradeType,
      TransferDowngradeTypeDto,
    );
  }

  @Mutation(() => Boolean)
  async removeTransferDowngradeType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.transferDowngradeTypeService.remove(input);
  }
}
