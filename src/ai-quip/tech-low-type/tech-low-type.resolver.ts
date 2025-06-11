import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TechLowTypeService } from './tech-low-type.service';
import { TechLowType } from './entities/tech-low-type.entity';
import { CreateTechLowTypeInput } from './dto/create-tech-low-type.input';
import { UpdateTechLowTypeInput } from './dto/update-tech-low-type.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { PaginationTechLowTypeDto } from './dto/pagination-tech-low-type.dto';

@Resolver(() => TechLowType)
export class TechLowTypeResolver {
  constructor(private readonly techLowTypeService: TechLowTypeService) {}

  @Mutation(() => Boolean)
  createTechLowType(
    @Args('createTechLowTypeInput')
    createTechLowTypeInput: CreateTechLowTypeInput,
  ) {
    return this.techLowTypeService.create(createTechLowTypeInput);
  }

  @Query(() => [TechLowType], { name: 'findAllTechLowType' })
  findAll() {
    return this.techLowTypeService.findAll();
  }

  @Query(() => PaginationTechLowTypeDto, {
    name: 'findAllPaginatedTechLowTypes',
  })
  findAllPagination(@Args('paginationDto') pagination: PaginateDTO) {
    return this.techLowTypeService.findAllPagination(pagination);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowType' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.techLowTypeService.findOne(id);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowTypeByName' })
  findOneByName(@Args('name', { type: () => String }) name: string) {
    return this.techLowTypeService.findOneByName(name);
  }

  @Query(() => TechLowType, { name: 'findOneTechLowTypeByTypeId' })
  findOneByTypeId(
    @Args('typeId', { type: () => Int }) typeId: number,
  ): Promise<TechLowType> {
    return this.techLowTypeService.findOneByTypeId(typeId);
  }

  @Mutation(() => TechLowType)
  updateTechLowType(
    @Args('updateTechLowTypeInput')
    updateTechLowTypeInput: UpdateTechLowTypeInput,
  ) {
    return this.techLowTypeService.update(updateTechLowTypeInput);
  }

  @Mutation(() => TechLowType)
  removeTechLowType(@Args('id', { type: () => String }) id: string) {
    return this.techLowTypeService.remove(id);
  }
}
