import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { ProductionC33 } from './production-c33.entity';
import { ProductionC33Service } from './production-c33.service';
import { CreateProductionC33Input, UpdateProductionC33Input } from './production-c33.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ProductionC33Page')
export class ProductionC33Page {
  @Field(() => Int)
  count: number;

  @Field(() => [ProductionC33], { nullable: 'items' })
  items: ProductionC33[];
}

@Resolver(() => ProductionC33)
export class ProductionC33Resolver {
  constructor(private readonly service: ProductionC33Service) {}

  @Query(() => ProductionC33Page, { name: 'productionC33Records' })
  async productionC33Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => ProductionC33, { name: 'createProductionC33' })
  async createProductionC33(@Args('input') input: CreateProductionC33Input) {
    return this.service.create(input);
  }

  @Mutation(() => ProductionC33, { name: 'updateProductionC33' })
  async updateProductionC33(@Args('input') input: UpdateProductionC33Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteProductionC33' })
  async deleteProductionC33(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
