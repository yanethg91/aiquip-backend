import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PaginateDTO } from '@ai-package/nestjs-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { CreateMachinaryTypeInput } from './dto/create-machinary-type.input';
import { MachinaryTypeDto } from './dto/machinary-type.dto';
import { MachinaryTypePaginationDtoOut } from './dto/pagination-machinary-type.dto';
import { UpdateMachinaryTypeInput } from './dto/update-machinary-type.input';
import { MachinaryType } from './entities/machinary-type.entity';
import { MachinaryTypeService } from './machinary-type.service';

@Resolver(() => MachinaryType)
export class MachinaryTypeResolver {
  constructor(
    private readonly service: MachinaryTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => MachinaryTypePaginationDtoOut)
  async getMachinaryType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<MachinaryTypePaginationDtoOut> {
    console.log('AQUIIIII');
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => MachinaryType, { name: 'machinarytype' })
  //findOne(@Args('id', { type: () => String}) id: string) {
  //  return this.service.findOne(id);
  //}

  @Mutation(() => MachinaryTypeDto)
  async createMachinaryType(
    @Args('createMachinaryType')
    machinarytypeInput: CreateMachinaryTypeInput,
  ): Promise<MachinaryTypeDto> {
    return await this.service.createMachinaryType(
      this.mapper.map(
        machinarytypeInput,
        CreateMachinaryTypeInput,
        MachinaryType,
      ),
    );
  }

  @Mutation(() => MachinaryType)
  async updateMachinaryType(
    @Args('updateMachinaryType')
    machinarytypeInput: UpdateMachinaryTypeInput,
  ): Promise<MachinaryTypeDto> {
    return await this.service.updateMachinaryType(
      this.mapper.map(
        machinarytypeInput,
        UpdateMachinaryTypeInput,
        MachinaryType,
      ),
    );
  }

  @Mutation(() => Boolean)
  async removeMachinaryType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.remove(input);
  }
}
