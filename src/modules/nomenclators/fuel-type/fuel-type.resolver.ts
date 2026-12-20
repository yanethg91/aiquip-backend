import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { FuelType } from './fuel-type.entity';
import { FuelTypeService } from './fuel-type.service';
import { CreateFuelTypeInput, UpdateFuelTypeInput } from './fuel-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('FuelTypePage')
export class FuelTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [FuelType], { nullable: 'items' })
  items: FuelType[];
}

@Resolver(() => FuelType)
export class FuelTypeResolver {
  constructor(private readonly service: FuelTypeService) {}


  @Query(() => FuelTypePage, { name: 'getFuelType' })
  async getFuelType(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => FuelType, { name: 'createFuelType' })
  async createFuelType(@Args('createFuelType') input: CreateFuelTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => FuelType, { name: 'updateFuelType' })
  async updateFuelType(@Args('updateFuelType') input: UpdateFuelTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeFuelType' })
  async removeFuelType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
