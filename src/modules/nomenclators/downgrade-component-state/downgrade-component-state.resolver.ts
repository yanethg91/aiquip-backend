import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { DowngradeComponentState } from './downgrade-component-state.entity';
import { DowngradeComponentStateService } from './downgrade-component-state.service';
import { CreateDowngradeComponentStateInput, UpdateDowngradeComponentStateInput } from './downgrade-component-state.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('DowngradeComponentStatePage')
export class DowngradeComponentStatePage {
  @Field(() => Int)
  count: number;

  @Field(() => [DowngradeComponentState], { nullable: 'items' })
  items: DowngradeComponentState[];
}

@Resolver(() => DowngradeComponentState)
export class DowngradeComponentStateResolver {
  constructor(private readonly service: DowngradeComponentStateService) {}


  @Query(() => DowngradeComponentStatePage, { name: 'getDowngradeComponentState' })
  async getDowngradeComponentState(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => DowngradeComponentState, { name: 'createDowngradeComponentState' })
  async createDowngradeComponentState(@Args('createDowngradeComponentState') input: CreateDowngradeComponentStateInput) {
    return this.service.create(input);
  }

  @Mutation(() => DowngradeComponentState, { name: 'updateDowngradeComponentState' })
  async updateDowngradeComponentState(@Args('updateDowngradeComponentState') input: UpdateDowngradeComponentStateInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeDowngradeComponentState' })
  async removeDowngradeComponentState(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
