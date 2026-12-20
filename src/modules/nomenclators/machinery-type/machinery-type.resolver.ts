import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { MachineryType } from './machinery-type.entity';
import { MachineryTypeService } from './machinery-type.service';
import { CreateMachineryTypeInput, UpdateMachineryTypeInput } from './machinery-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('MachineryTypePage')
export class MachineryTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [MachineryType], { nullable: 'items' })
  items: MachineryType[];
}

@Resolver(() => MachineryType)
export class MachineryTypeResolver {
  constructor(private readonly service: MachineryTypeService) {}


  @Query(() => MachineryTypePage, { name: 'getMachineryType' })
  async getMachineryType(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => MachineryType, { name: 'createMachineryType' })
  async createMachineryType(@Args('createMachineryType') input: CreateMachineryTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => MachineryType, { name: 'updateMachineryType' })
  async updateMachineryType(@Args('updateMachineryType') input: UpdateMachineryTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeMachineryType' })
  async removeMachineryType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
