import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Grease } from './entities/grease.entity';
import { GreaseService } from './grease.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { GreasePaginationDtoOut } from './dto/pagination-grease.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { GreaseDto } from './dto/grease.dto';
import { CreateGreaseInput } from './dto/create-grease.input';
import { UpdateGreaseInput } from './dto/update-grease.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Grease)
export class GreaseResolver {
  constructor(
    private readonly service: GreaseService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => GreasePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_list')
  async getGrease(
    @Args('paginateDto')
    pagination: PaginateDTO,
  ): Promise<GreasePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Grease)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_one')
  async findOneGrease(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Grease> {
    return await this.service.findOne(id);
  }

  @Mutation(() => GreaseDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_create')
  async createGrease(
    @Args('createGrease')
    greaseInput: CreateGreaseInput,
  ): Promise<GreaseDto> {
    return this.mapper.map(
      await this.service.createGrease(greaseInput),
      Grease,
      GreaseDto,
    );
  }

  @Mutation(() => GreaseDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_update')
  async updateGrease(
    @Args('updateGrease')
    greaseInput: UpdateGreaseInput,
  ): Promise<GreaseDto> {
    return this.mapper.map(
      await this.service.updateGrease(greaseInput),
      Grease,
      GreaseDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_delete')
  async removeGrease(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.removeGrease(input);
    return true;
  }
}
