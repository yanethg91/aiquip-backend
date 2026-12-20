import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { TaxType } from './tax-type.entity';
import { TaxTypeService } from './tax-type.service';
import { CreateTaxTypeInput, UpdateTaxTypeInput } from './tax-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('TaxTypePage')
export class TaxTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TaxType], { nullable: 'items' })
  items: TaxType[];
}

@Resolver(() => TaxType)
export class TaxTypeResolver {
  constructor(private readonly service: TaxTypeService) {}


  @Query(() => TaxTypePage, { name: 'getTaxType' })
  async getTaxType(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => TaxType, { name: 'createTaxType' })
  async createTaxType(@Args('createTaxType') input: CreateTaxTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => TaxType, { name: 'updateTaxType' })
  async updateTaxType(@Args('updateTaxType') input: UpdateTaxTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeTaxType' })
  async removeTaxType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
