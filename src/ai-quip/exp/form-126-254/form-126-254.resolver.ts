import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Form126_254Dto } from './dto/form-126-254.dto';
import { CreateForm126_254Input } from './dto/create-form-126-254.input';
import { UpdateForm126_254Input } from './dto/update-form-126-254.input';
import { PaginationForm126_254Dto } from './dto/pagination-form-126-254.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Form126_254Service } from './form-126-254.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { Form126_254DtoPaginateOutDto } from './dto/form126_254dto-paginate-out.dto';

@Resolver(() => Form126_254Dto)
@UseGuards(PermissionsGuard)
export class Form126_254Resolver {
  constructor(private readonly service: Form126_254Service) {}

  @Mutation(() => Form126_254Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_create')
  async createForm126_254(
    @Args('input') input: CreateForm126_254Input,
  ): Promise<Form126_254Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_list')
  async form126_254Records(
    @Args('args', { nullable: true }) args: PaginationForm126_254Dto,
  ): Promise<Form126_254DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationForm126_254Dto());
  }

  @Query(() => Form126_254Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_list')
  async form126_254Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Form126_254Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Form126_254Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_list')
  async form126_254ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<Form126_254Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => Form126_254Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_update')
  async updateForm126_254(
    @Args('input') input: UpdateForm126_254Input,
  ): Promise<Form126_254Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_254_delete')
  async deleteForm126_254(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
