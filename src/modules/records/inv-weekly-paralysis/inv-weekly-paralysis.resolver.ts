import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvWeeklyParalysis } from './inv-weekly-paralysis.entity';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { CreateInvWeeklyParalysisInput, UpdateInvWeeklyParalysisInput } from './inv-weekly-paralysis.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvWeeklyParalysisPage')
export class InvWeeklyParalysisPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvWeeklyParalysis], { nullable: 'items' })
  items: InvWeeklyParalysis[];
}

@Resolver(() => InvWeeklyParalysis)
export class InvWeeklyParalysisResolver {
  constructor(private readonly service: InvWeeklyParalysisService) {}

  @Query(() => InvWeeklyParalysisPage, { name: 'invWeeklyParalysisRecords' })
  async invWeeklyParalysisRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvWeeklyParalysis, { name: 'createInvWeeklyParalysis' })
  async createInvWeeklyParalysis(@Args('input') input: CreateInvWeeklyParalysisInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvWeeklyParalysis, { name: 'updateInvWeeklyParalysis' })
  async updateInvWeeklyParalysis(@Args('input') input: UpdateInvWeeklyParalysisInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvWeeklyParalysis' })
  async deleteInvWeeklyParalysis(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
