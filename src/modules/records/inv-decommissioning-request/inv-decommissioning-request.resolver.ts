import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvDecommissioningRequest } from './inv-decommissioning-request.entity';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { CreateInvDecommissioningRequestInput, UpdateInvDecommissioningRequestInput } from './inv-decommissioning-request.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvDecommissioningRequestPage')
export class InvDecommissioningRequestPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvDecommissioningRequest], { nullable: 'items' })
  items: InvDecommissioningRequest[];
}

@Resolver(() => InvDecommissioningRequest)
export class InvDecommissioningRequestResolver {
  constructor(private readonly service: InvDecommissioningRequestService) {}

  @Query(() => InvDecommissioningRequestPage, { name: 'invDecommissioningRequestRecords' })
  async invDecommissioningRequestRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvDecommissioningRequest, { name: 'createInvDecommissioningRequest' })
  async createInvDecommissioningRequest(@Args('input') input: CreateInvDecommissioningRequestInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvDecommissioningRequest, { name: 'updateInvDecommissioningRequest' })
  async updateInvDecommissioningRequest(@Args('input') input: UpdateInvDecommissioningRequestInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvDecommissioningRequest' })
  async deleteInvDecommissioningRequest(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
