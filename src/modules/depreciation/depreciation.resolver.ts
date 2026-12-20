import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Depreciation, CreateDepreciationInput, UpdateDepreciationInput } from './depreciation.entity';
import { DepreciationService } from './depreciation.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';

@ObjectType('DepreciationPage')
export class DepreciationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Depreciation], { nullable: 'items' })
  items: Depreciation[];
}

@Resolver(() => Depreciation)
export class DepreciationResolver {
  constructor(private readonly service: DepreciationService) {}

  @Query(() => DepreciationPage, { name: 'getDepreciation' })
  async getDepreciation(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Query(() => Depreciation, { name: 'findOneByEquipmentId', nullable: true })
  async findOneByEquipmentId(@Args('equipmentId') equipmentId: string) {
    return this.service.findOneByEquipmentId(equipmentId);
  }

  @Mutation(() => Boolean, { name: 'createDepreciation' })
  async createDepreciation(@Args('createDepreciation') createDepreciation: CreateDepreciationInput) {
    return this.service.createDepreciation(createDepreciation);
  }

  @Mutation(() => Boolean, { name: 'updateDepreciation' })
  async updateDepreciation(@Args('updateDepreciation') updateDepreciation: UpdateDepreciationInput) {
    return this.service.updateDepreciation(updateDepreciation);
  }
}
