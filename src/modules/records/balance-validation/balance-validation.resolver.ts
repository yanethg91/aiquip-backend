import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceValidation } from './balance-validation.entity';
import { BalanceValidationService } from './balance-validation.service';
import { CreateBalanceValidationInput, UpdateBalanceValidationInput } from './balance-validation.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BalanceValidationPage')
export class BalanceValidationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [BalanceValidation], { nullable: 'items' })
  items: BalanceValidation[];
}

@Resolver(() => BalanceValidation)
export class BalanceValidationResolver {
  constructor(private readonly service: BalanceValidationService) {}

  @Query(() => BalanceValidationPage, { name: 'balanceValidations' })
  async balanceValidations(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => BalanceValidation, { name: 'createBalanceValidation' })
  async createBalanceValidation(@Args('input') input: CreateBalanceValidationInput) {
    return this.service.create(input);
  }

  @Mutation(() => BalanceValidation, { name: 'updateBalanceValidation' })
  async updateBalanceValidation(@Args('input') input: UpdateBalanceValidationInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteBalanceValidation' })
  async deleteBalanceValidation(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
