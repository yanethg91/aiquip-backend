import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Form126_241Dto } from './dto/form-126-241.dto';
import { CreateForm126_241Input } from './dto/create-form-126-241.input';
import { UpdateForm126_241Input } from './dto/update-form-126-241.input';
import { PaginationForm126_241Dto } from './dto/pagination-form-126-241.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Form126_241Service } from './form-126-241.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { Form126_241DtoPaginateOutDto } from './dto/form126_241dto-paginate-out.dto';

@Resolver(() => Form126_241Dto)
@UseGuards(PermissionsGuard)
export class Form126_241Resolver {
  constructor(private readonly service: Form126_241Service) {}

  @Mutation(() => Form126_241Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_create')
  async createForm126_241(
    @Args('input') input: CreateForm126_241Input,
  ): Promise<Form126_241Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_list')
  async form126_241Records(
    @Args('args', { nullable: true }) args: PaginationForm126_241Dto,
  ): Promise<Form126_241DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationForm126_241Dto());
  }

  @Query(() => Form126_241Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_list')
  async form126_241Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Form126_241Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Form126_241Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_list')
  async form126_241ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<Form126_241Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => Form126_241Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_update')
  async updateForm126_241(
    @Args('input') input: UpdateForm126_241Input,
  ): Promise<Form126_241Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_241_delete')
  async deleteForm126_241(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
