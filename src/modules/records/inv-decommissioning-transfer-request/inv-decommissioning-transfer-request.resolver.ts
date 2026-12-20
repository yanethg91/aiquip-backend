import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.entity';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { CreateInvDecommissioningTransferRequestInput, UpdateInvDecommissioningTransferRequestInput } from './inv-decommissioning-transfer-request.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvDecommissioningTransferRequestPage')
export class InvDecommissioningTransferRequestPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvDecommissioningTransferRequest], { nullable: 'items' })
  items: InvDecommissioningTransferRequest[];
}

@Resolver(() => InvDecommissioningTransferRequest)
export class InvDecommissioningTransferRequestResolver {
  constructor(private readonly service: InvDecommissioningTransferRequestService) {}

  @Query(() => InvDecommissioningTransferRequestPage, { name: 'invDecommissioningTransferRequestRecords' })
  async invDecommissioningTransferRequestRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvDecommissioningTransferRequest, { name: 'createInvDecommissioningTransferRequest' })
  async createInvDecommissioningTransferRequest(@Args('input') input: CreateInvDecommissioningTransferRequestInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvDecommissioningTransferRequest, { name: 'updateInvDecommissioningTransferRequest' })
  async updateInvDecommissioningTransferRequest(@Args('input') input: UpdateInvDecommissioningTransferRequestInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvDecommissioningTransferRequest' })
  async deleteInvDecommissioningTransferRequest(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
