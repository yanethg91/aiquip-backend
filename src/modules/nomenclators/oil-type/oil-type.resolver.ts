import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { OilType } from './oil-type.entity';
import { OilTypeService } from './oil-type.service';
import { CreateOilTypeInput, UpdateOilTypeInput } from './oil-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('OilTypePage')
export class OilTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [OilType], { nullable: 'items' })
  items: OilType[];
}

@Resolver(() => OilType)
export class OilTypeResolver {
  constructor(private readonly service: OilTypeService) {}


  @Query(() => OilTypePage, { name: 'getOilType' })
  async getOilType(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => OilType, { name: 'createOilType' })
  async createOilType(@Args('createOilType') input: CreateOilTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => OilType, { name: 'updateOilType' })
  async updateOilType(@Args('updateOilType') input: UpdateOilTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeOilType' })
  async removeOilType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
