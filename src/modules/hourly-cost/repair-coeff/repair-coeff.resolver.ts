import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { RepairCoeff } from './repair-coeff.entity';
import { RepairCoeffService } from './repair-coeff.service';
import { CreateRepairCoeffInput, UpdateRepairCoeffInput } from './repair-coeff.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('RepairCoeffPage')
export class RepairCoeffPage {
  @Field(() => Int)
  count: number;

  @Field(() => [RepairCoeff], { nullable: 'items' })
  items: RepairCoeff[];
}

@Resolver(() => RepairCoeff)
export class RepairCoeffResolver {
  constructor(private readonly service: RepairCoeffService) {}


  @Query(() => RepairCoeffPage, { name: 'getRepairCoeff' })
  async getRepairCoeff(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => RepairCoeff, { name: 'createRepairCoeff' })
  async createRepairCoeff(@Args('createRepairCoeff') input: CreateRepairCoeffInput) {
    return this.service.create(input);
  }

  @Mutation(() => RepairCoeff, { name: 'updateRepairCoeff' })
  async updateRepairCoeff(@Args('updateRepairCoeff') input: UpdateRepairCoeffInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeRepairCoeff' })
  async removeRepairCoeff(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
