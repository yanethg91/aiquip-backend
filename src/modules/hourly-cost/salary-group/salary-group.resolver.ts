import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { SalaryGroup } from './salary-group.entity';
import { SalaryGroupService } from './salary-group.service';
import { CreateSalaryGroupInput, UpdateSalaryGroupInput } from './salary-group.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('SalaryGroupPage')
export class SalaryGroupPage {
  @Field(() => Int)
  count: number;

  @Field(() => [SalaryGroup], { nullable: 'items' })
  items: SalaryGroup[];
}

@Resolver(() => SalaryGroup)
export class SalaryGroupResolver {
  constructor(private readonly service: SalaryGroupService) {}


  @Query(() => SalaryGroupPage, { name: 'getSalaryGroup' })
  async getSalaryGroup(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => SalaryGroup, { name: 'createSalaryGroup' })
  async createSalaryGroup(@Args('createSalaryGroup') input: CreateSalaryGroupInput) {
    return this.service.create(input);
  }

  @Mutation(() => SalaryGroup, { name: 'updateSalaryGroup' })
  async updateSalaryGroup(@Args('updateSalaryGroup') input: UpdateSalaryGroupInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeSalaryGroup' })
  async removeSalaryGroup(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
