import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvDepreciation } from './inv-depreciation.entity';
import { InvDepreciationService } from './inv-depreciation.service';
import { CreateInvDepreciationInput, UpdateInvDepreciationInput } from './inv-depreciation.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvDepreciationPage')
export class InvDepreciationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvDepreciation], { nullable: 'items' })
  items: InvDepreciation[];
}

@Resolver(() => InvDepreciation)
export class InvDepreciationResolver {
  constructor(private readonly service: InvDepreciationService) {}

  @Query(() => InvDepreciationPage, { name: 'invDepreciationRecords' })
  async invDepreciationRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvDepreciation, { name: 'createInvDepreciation' })
  async createInvDepreciation(@Args('input') input: CreateInvDepreciationInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvDepreciation, { name: 'updateInvDepreciation' })
  async updateInvDepreciation(@Args('input') input: UpdateInvDepreciationInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvDepreciation' })
  async deleteInvDepreciation(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
