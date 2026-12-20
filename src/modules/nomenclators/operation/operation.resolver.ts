import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Operation } from './operation.entity';
import { OperationService } from './operation.service';
import { CreateOperationInput, UpdateOperationInput } from './operation.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('OperationPage')
export class OperationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Operation], { nullable: 'items' })
  items: Operation[];
}

@Resolver(() => Operation)
export class OperationResolver {
  constructor(private readonly service: OperationService) {}


  @Query(() => OperationPage, { name: 'getOperations' })
  async getOperations(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Operation, { name: 'createOperation' })
  async createOperation(@Args('createOperation', { nullable: true }) createOperation?: CreateOperationInput, @Args('createOperationInput', { nullable: true }) createOperationInput?: CreateOperationInput) {
    return this.service.create((createOperation ?? createOperationInput) as CreateOperationInput);
  }

  @Mutation(() => Operation, { name: 'updateOperation' })
  async updateOperation(@Args('updateOperation', { nullable: true }) updateOperation?: UpdateOperationInput, @Args('updateOperationInput', { nullable: true }) updateOperationInput?: UpdateOperationInput) {
    return this.service.update((updateOperation ?? updateOperationInput) as UpdateOperationInput);
  }

  @Mutation(() => Boolean, { name: 'removeOperation' })
  async removeOperation(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  @Mutation(() => Boolean, { name: 'deleteOperation' })
  async deleteOperation(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
