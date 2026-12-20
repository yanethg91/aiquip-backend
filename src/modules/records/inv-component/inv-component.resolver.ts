import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvComponent } from './inv-component.entity';
import { InvComponentService } from './inv-component.service';
import { CreateInvComponentInput, UpdateInvComponentInput } from './inv-component.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvComponentPage')
export class InvComponentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvComponent], { nullable: 'items' })
  items: InvComponent[];
}

@Resolver(() => InvComponent)
export class InvComponentResolver {
  constructor(private readonly service: InvComponentService) {}

  @Query(() => InvComponentPage, { name: 'invComponentRecords' })
  async invComponentRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvComponent, { name: 'createInvComponent' })
  async createInvComponent(@Args('input') input: CreateInvComponentInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvComponent, { name: 'updateInvComponent' })
  async updateInvComponent(@Args('input') input: UpdateInvComponentInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvComponent' })
  async deleteInvComponent(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
