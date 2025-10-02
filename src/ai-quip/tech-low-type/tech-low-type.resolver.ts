/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TechLowTypeService } from './tech-low-type.service';
import { TechLowType } from './entities/tech-low-type.entity';
import { CreateTechLowTypeInput } from './dto/create-tech-low-type.input';
import { UpdateTechLowTypeInput } from './dto/update-tech-low-type.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { PaginationTechLowTypeDto } from './dto/pagination-tech-low-type.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => TechLowType)
export class TechLowTypeResolver {
  constructor(private readonly techLowTypeService: TechLowTypeService) {}

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_create')
  createTechLowType(
    @Args('createTechLowTypeInput')
    createTechLowTypeInput: CreateTechLowTypeInput,
  ) {
    return this.techLowTypeService.create(createTechLowTypeInput);
  }

  @Query(() => [TechLowType], { name: 'findAllTechLowType' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_list')
  findAll() {
    return this.techLowTypeService.findAll();
  }

  @Query(() => PaginationTechLowTypeDto, {
    name: 'findAllPaginatedTechLowTypes',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_list')
  findAllPagination(@Args('paginationDto') pagination: PaginateDTO) {
    return this.techLowTypeService.findAllPagination(pagination);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowType' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_one')
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.techLowTypeService.findOne(id);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowTypeByName' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_one')
  findOneByName(@Args('name', { type: () => String }) name: string) {
    return this.techLowTypeService.findOneByName(name);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowTypeByTypeId' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_one')
  findOneByTypeId(
    @Args('typeId', { type: () => Int }) typeId: number,
  ): Promise<TechLowType> {
    return this.techLowTypeService.findOneByTypeId(typeId);
  }

  @Mutation(() => TechLowType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_update')
  updateTechLowType(
    @Args('updateTechLowTypeInput')
    updateTechLowTypeInput: UpdateTechLowTypeInput,
  ) {
    return this.techLowTypeService.update(updateTechLowTypeInput);
  }

  @Mutation(() => TechLowType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('tech_low_type_delete')
  removeTechLowType(@Args('id', { type: () => String }) id: string) {
    return this.techLowTypeService.remove(id);
  }
}
