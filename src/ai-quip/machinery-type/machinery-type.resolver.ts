import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { CreateMachineryTypeInput } from './dto/create-Machinery-type.input';
import { MachineryTypeDto } from './dto/Machinery-type.dto';
import { MachineryTypePaginationDtoOut } from './dto/pagination-Machinery-type.dto';
import { UpdateMachineryTypeInput } from './dto/update-Machinery-type.input';
import { MachineryType } from './entities/Machinery-type.entity';
import { MachineryTypeService } from './Machinery-type.service';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => MachineryType)
export class MachineryTypeResolver {
  constructor(
    private readonly service: MachineryTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => MachineryTypePaginationDtoOut)
  async getMachineryType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<MachineryTypePaginationDtoOut> {
    console.log('AQUIIIII');
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => MachineryType, { name: 'machinerytype' })
  //findOne(@Args('id', { type: () => String}) id: string) {
  //  return this.service.findOne(id);
  //}

  @Mutation(() => MachineryTypeDto)
  async createMachineryType(
    @Args('createMachineryType')
    machinerytypeInput: CreateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.service.createMachineryType(
      this.mapper.map(
        machinerytypeInput,
        CreateMachineryTypeInput,
        MachineryType,
      ),
    );
  }

  @Mutation(() => MachineryType)
  async updateMachineryType(
    @Args('updateMachineryType')
    machinerytypeInput: UpdateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.service.updateMachineryType(
      this.mapper.map(
        machinerytypeInput,
        UpdateMachineryTypeInput,
        MachineryType,
      ),
    );
  }

  @Mutation(() => Boolean)
  async removeMachineryType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
