import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { SalaryScale } from './salary-scale.entity';
import { SalaryScaleService } from './salary-scale.service';
import { CreateSalaryScaleInput, UpdateSalaryScaleInput } from './salary-scale.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('SalaryScalePage')
export class SalaryScalePage {
  @Field(() => Int)
  count: number;

  @Field(() => [SalaryScale], { nullable: 'items' })
  items: SalaryScale[];
}

@Resolver(() => SalaryScale)
export class SalaryScaleResolver {
  constructor(private readonly service: SalaryScaleService) {}


  @Query(() => SalaryScalePage, { name: 'getSalaryScale' })
  async getSalaryScale(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => SalaryScale, { name: 'createSalaryScale' })
  async createSalaryScale(@Args('createSalaryScale') input: CreateSalaryScaleInput) {
    return this.service.create(input);
  }

  @Mutation(() => SalaryScale, { name: 'updateSalaryScale' })
  async updateSalaryScale(@Args('updateSalaryScale') input: UpdateSalaryScaleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeSalaryScale' })
  async removeSalaryScale(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
