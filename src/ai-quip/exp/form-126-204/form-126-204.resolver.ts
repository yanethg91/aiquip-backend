import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Form126_204Dto } from './dto/form-126-204.dto';
import { CreateForm126_204Input } from './dto/create-form-126-204.input';
import { UpdateForm126_204Input } from './dto/update-form-126-204.input';
import { PaginationForm126_204Dto } from './dto/pagination-form-126-204.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { Form126_204Service } from './form-126-204.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { Form126_204DtoPaginateOutDto } from './dto/form126_204dto-paginate-out.dto';

@Resolver(() => Form126_204Dto)
@UseGuards(PermissionsGuard)
export class Form126_204Resolver {
  constructor(private readonly service: Form126_204Service) {}

  @Mutation(() => Form126_204Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_create')
  async createForm126_204(
    @Args('input') input: CreateForm126_204Input,
  ): Promise<Form126_204Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_list')
  async form126_204Records(
    @Args('args', { nullable: true }) args: PaginationForm126_204Dto,
  ): Promise<Form126_204DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationForm126_204Dto());
  }

  @Query(() => Form126_204Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_list')
  async form126_204Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Form126_204Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [Form126_204Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_list')
  async form126_204ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<Form126_204Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => Form126_204Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_update')
  async updateForm126_204(
    @Args('input') input: UpdateForm126_204Input,
  ): Promise<Form126_204Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('form_126_204_delete')
  async deleteForm126_204(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
