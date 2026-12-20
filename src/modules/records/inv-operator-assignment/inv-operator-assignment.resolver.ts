import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvOperatorAssignment } from './inv-operator-assignment.entity';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { CreateInvOperatorAssignmentInput, UpdateInvOperatorAssignmentInput } from './inv-operator-assignment.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvOperatorAssignmentPage')
export class InvOperatorAssignmentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvOperatorAssignment], { nullable: 'items' })
  items: InvOperatorAssignment[];
}

@Resolver(() => InvOperatorAssignment)
export class InvOperatorAssignmentResolver {
  constructor(private readonly service: InvOperatorAssignmentService) {}

  @Query(() => InvOperatorAssignmentPage, { name: 'invOperatorAssignmentRecords' })
  async invOperatorAssignmentRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvOperatorAssignment, { name: 'createInvOperatorAssignment' })
  async createInvOperatorAssignment(@Args('input') input: CreateInvOperatorAssignmentInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvOperatorAssignment, { name: 'updateInvOperatorAssignment' })
  async updateInvOperatorAssignment(@Args('input') input: UpdateInvOperatorAssignmentInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvOperatorAssignment' })
  async deleteInvOperatorAssignment(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
