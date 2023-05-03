import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Tag } from './entities/tag.entity';
import { TagService } from './tag.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '../../config/pagination/dto/paginate.dto';
import { TagPaginationDtoOut } from './dto/pagination-tag.dto';
import { TagDto } from './dto/tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { ExampleException } from '../../common/error-handler/custom-error.handler';
import { PaginateOutDTO } from '../../config/pagination/dto/paginate-out.dto';
import { BadRequestException, HttpException } from '@nestjs/common';

@Resolver(() => Tag)
export class TagResolver {
  constructor(
    private readonly service: TagService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => TagPaginationDtoOut)
  async getTag(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<TagPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => TagDto)
  async createTag(
    @Args('createTag')
    tagInput: CreateTagDto,
  ): Promise<TagDto> {
    throw new BadRequestException('HOHO');
    return await this.service.createTag(
      this.mapper.map(tagInput, CreateTagDto, Tag),
    );
  }

  @Mutation(() => TagDto)
  async updateTag(
    @Args('updateTag')
    tagInput: UpdateTagDto,
  ): Promise<TagDto> {
    return await this.service.updateTag(
      this.mapper.map(tagInput, UpdateTagDto, Tag),
    );
  }

  @Mutation(() => Boolean)
  async remove(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
