import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { GreaseType } from './grease-type.entity';
import { GreaseTypeService } from './grease-type.service';
import { CreateGreaseTypeInput, UpdateGreaseTypeInput } from './grease-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('GreaseTypePage')
export class GreaseTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [GreaseType], { nullable: 'items' })
  items: GreaseType[];
}

@Resolver(() => GreaseType)
export class GreaseTypeResolver {
  constructor(private readonly service: GreaseTypeService) {}


  @Query(() => GreaseTypePage, { name: 'getGreaseType' })
  async getGreaseType(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => GreaseType, { name: 'createGreaseType' })
  async createGreaseType(@Args('createGreaseType') input: CreateGreaseTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => GreaseType, { name: 'updateGreaseType' })
  async updateGreaseType(@Args('updateGreaseType') input: UpdateGreaseTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeGreaseType' })
  async removeGreaseType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
