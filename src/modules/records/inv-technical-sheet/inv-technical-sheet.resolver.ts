import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvTechnicalSheet } from './inv-technical-sheet.entity';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { CreateInvTechnicalSheetInput, UpdateInvTechnicalSheetInput } from './inv-technical-sheet.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvTechnicalSheetPage')
export class InvTechnicalSheetPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvTechnicalSheet], { nullable: 'items' })
  items: InvTechnicalSheet[];
}

@Resolver(() => InvTechnicalSheet)
export class InvTechnicalSheetResolver {
  constructor(private readonly service: InvTechnicalSheetService) {}

  @Query(() => InvTechnicalSheetPage, { name: 'invTechnicalSheetRecords' })
  async invTechnicalSheetRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvTechnicalSheet, { name: 'createInvTechnicalSheet' })
  async createInvTechnicalSheet(@Args('input') input: CreateInvTechnicalSheetInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvTechnicalSheet, { name: 'updateInvTechnicalSheet' })
  async updateInvTechnicalSheet(@Args('input') input: UpdateInvTechnicalSheetInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvTechnicalSheet' })
  async deleteInvTechnicalSheet(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
