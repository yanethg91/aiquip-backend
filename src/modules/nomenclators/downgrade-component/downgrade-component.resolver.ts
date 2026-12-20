import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { DowngradeComponent } from './downgrade-component.entity';
import { DowngradeComponentService } from './downgrade-component.service';
import { CreateDowngradeComponentInput, UpdateDowngradeComponentInput } from './downgrade-component.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('DowngradeComponentPage')
export class DowngradeComponentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [DowngradeComponent], { nullable: 'items' })
  items: DowngradeComponent[];
}

@Resolver(() => DowngradeComponent)
export class DowngradeComponentResolver {
  constructor(private readonly service: DowngradeComponentService) {}


  @Query(() => DowngradeComponentPage, { name: 'getDowngradeComponent' })
  async getDowngradeComponent(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => DowngradeComponent, { name: 'createDowngradeComponent' })
  async createDowngradeComponent(@Args('createDowngradeComponent') input: CreateDowngradeComponentInput) {
    return this.service.create(input);
  }

  @Mutation(() => DowngradeComponent, { name: 'updateDowngradeComponent' })
  async updateDowngradeComponent(@Args('updateDowngradeComponent') input: UpdateDowngradeComponentInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeDowngradeComponent' })
  async removeDowngradeComponent(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
