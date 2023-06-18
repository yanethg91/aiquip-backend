import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import { CreateDowngradeComponentInput } from './dto/create-downgrade-component.input';
import { UpdateDowngradeComponentInput } from './dto/update-downgrade-component.input';
import { PaginateDTO } from '@ai-package/nestjs-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { DowngradeComponentDto } from './dto/downgrade-component.dto';
import { DowngradeComponentPaginationDtoOut } from './dto/pagination-downgrade-component.dto';

@Resolver(() => DowngradeComponent)
export class DowngradeComponentResolver {
  constructor(
    private readonly service: DowngradeComponentService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DowngradeComponentPaginationDtoOut)
  async getDowngradeComponent(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DowngradeComponentPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => DowngradeComponent, { name: 'downgradecomponent' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.downgradecomponentService.findOne(id);
  //}

  @Mutation(() => DowngradeComponentDto)
  async createDowngradeComponent(
    @Args('createDowngradeComponent')
    downgradecomponentInput: CreateDowngradeComponentInput,
  ): Promise<DowngradeComponentDto> {
    return this.mapper.map(
      await this.service.createDowngradeComponent(downgradecomponentInput),
      DowngradeComponent,
      DowngradeComponentDto,
    );
  }

  @Mutation(() => DowngradeComponentDto)
  async updateDowngradeComponent(
    @Args('updateDowngradeComponent')
    downgradecomponentInput: UpdateDowngradeComponentInput,
  ): Promise<DowngradeComponentDto> {
    return this.mapper.map(
      await this.service.updateDowngradeComponent(downgradecomponentInput),
      DowngradeComponent,
      DowngradeComponentDto,
    );
  }

  @Mutation(() => Boolean)
  async removeDowngradeComponent(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
