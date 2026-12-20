import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InsuranceRate } from './insurance-rate.entity';
import { InsuranceRateService } from './insurance-rate.service';
import { CreateInsuranceRateInput, UpdateInsuranceRateInput } from './insurance-rate.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InsuranceRatePage')
export class InsuranceRatePage {
  @Field(() => Int)
  count: number;

  @Field(() => [InsuranceRate], { nullable: 'items' })
  items: InsuranceRate[];
}

@Resolver(() => InsuranceRate)
export class InsuranceRateResolver {
  constructor(private readonly service: InsuranceRateService) {}


  @Query(() => InsuranceRatePage, { name: 'getInsuranceRate' })
  async getInsuranceRate(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => InsuranceRate, { name: 'createInsuranceRate' })
  async createInsuranceRate(@Args('createInsuranceRate') input: CreateInsuranceRateInput) {
    return this.service.create(input);
  }

  @Mutation(() => InsuranceRate, { name: 'updateInsuranceRate' })
  async updateInsuranceRate(@Args('updateInsuranceRate') input: UpdateInsuranceRateInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeInsuranceRate' })
  async removeInsuranceRate(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
