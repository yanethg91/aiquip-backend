import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Province } from './province.entity';
import { ProvinceService } from './province.service';
import { CreateProvinceInput, UpdateProvinceInput } from './province.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ProvincePage')
export class ProvincePage {
  @Field(() => Int)
  count: number;

  @Field(() => [Province], { nullable: 'items' })
  items: Province[];
}

@Resolver(() => Province)
export class ProvinceResolver {
  constructor(private readonly service: ProvinceService) {}


  @Query(() => ProvincePage, { name: 'getProvince' })
  async getProvince(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Province, { name: 'createProvince' })
  async createProvince(@Args('createProvince') input: CreateProvinceInput) {
    return this.service.create(input);
  }

  @Mutation(() => Province, { name: 'updateProvince' })
  async updateProvince(@Args('updateProvince') input: UpdateProvinceInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteProvince' })
  async deleteProvince(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
