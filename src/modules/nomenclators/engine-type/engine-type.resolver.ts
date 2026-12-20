import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { EngineType } from './engine-type.entity';
import { EngineTypeService } from './engine-type.service';
import { CreateEngineTypeInput, UpdateEngineTypeInput } from './engine-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EngineTypePage')
export class EngineTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [EngineType], { nullable: 'items' })
  items: EngineType[];
}

@Resolver(() => EngineType)
export class EngineTypeResolver {
  constructor(private readonly service: EngineTypeService) {}


  @Query(() => EngineTypePage, { name: 'getEngineType' })
  async getEngineType(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => EngineType, { name: 'createEngineType' })
  async createEngineType(@Args('createEngineType') input: CreateEngineTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => EngineType, { name: 'updateEngineType' })
  async updateEngineType(@Args('updateEngineType') input: UpdateEngineTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeEngineType' })
  async removeEngineType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
