import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Brand } from './brand.entity';
import { BrandService } from './brand.service';
import { CreateBrandInput, UpdateBrandInput } from './brand.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BrandPage')
export class BrandPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Brand], { nullable: 'items' })
  items: Brand[];
}

@Resolver(() => Brand)
export class BrandResolver {
  constructor(private readonly service: BrandService) {}


  @Query(() => BrandPage, { name: 'getBrand' })
  async getBrand(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Brand, { name: 'createBrand' })
  async createBrand(@Args('createBrand') input: CreateBrandInput) {
    return this.service.create(input);
  }

  @Mutation(() => Brand, { name: 'updateBrand' })
  async updateBrand(@Args('updateBrand') input: UpdateBrandInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeBrand' })
  async removeBrand(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
