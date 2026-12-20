import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvDecommissioningDocument } from './inv-decommissioning-document.entity';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { CreateInvDecommissioningDocumentInput, UpdateInvDecommissioningDocumentInput } from './inv-decommissioning-document.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvDecommissioningDocumentPage')
export class InvDecommissioningDocumentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvDecommissioningDocument], { nullable: 'items' })
  items: InvDecommissioningDocument[];
}

@Resolver(() => InvDecommissioningDocument)
export class InvDecommissioningDocumentResolver {
  constructor(private readonly service: InvDecommissioningDocumentService) {}

  @Query(() => InvDecommissioningDocumentPage, { name: 'invDecommissioningDocumentRecords' })
  async invDecommissioningDocumentRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvDecommissioningDocument, { name: 'createInvDecommissioningDocument' })
  async createInvDecommissioningDocument(@Args('input') input: CreateInvDecommissioningDocumentInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvDecommissioningDocument, { name: 'updateInvDecommissioningDocument' })
  async updateInvDecommissioningDocument(@Args('input') input: UpdateInvDecommissioningDocumentInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvDecommissioningDocument' })
  async deleteInvDecommissioningDocument(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
