import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Coefficient } from './coefficient.entity';
import { CoefficientService } from './coefficient.service';
import { CreateCoefficientInput, UpdateCoefficientInput } from './coefficient.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('CoefficientPage')
export class CoefficientPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Coefficient], { nullable: 'items' })
  items: Coefficient[];
}

@Resolver(() => Coefficient)
export class CoefficientResolver {
  constructor(private readonly service: CoefficientService) {}


  @Query(() => CoefficientPage, { name: 'getCoefficient' })
  async getCoefficient(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => Coefficient, { name: 'createCoefficient' })
  async createCoefficient(@Args('createCoefficient') input: CreateCoefficientInput) {
    return this.service.create(input);
  }

  @Mutation(() => Coefficient, { name: 'updateCoefficient' })
  async updateCoefficient(@Args('updateCoefficient') input: UpdateCoefficientInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeCoefficient' })
  async removeCoefficient(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
