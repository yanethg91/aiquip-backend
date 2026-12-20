import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvTransfer } from './inv-transfer.entity';
import { InvTransferService } from './inv-transfer.service';
import { CreateInvTransferInput, UpdateInvTransferInput } from './inv-transfer.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvTransferPage')
export class InvTransferPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvTransfer], { nullable: 'items' })
  items: InvTransfer[];
}

@Resolver(() => InvTransfer)
export class InvTransferResolver {
  constructor(private readonly service: InvTransferService) {}

  @Query(() => InvTransferPage, { name: 'invTransferRecords' })
  async invTransferRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvTransfer, { name: 'createInvTransfer' })
  async createInvTransfer(@Args('input') input: CreateInvTransferInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvTransfer, { name: 'updateInvTransfer' })
  async updateInvTransfer(@Args('input') input: UpdateInvTransferInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvTransfer' })
  async deleteInvTransfer(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
