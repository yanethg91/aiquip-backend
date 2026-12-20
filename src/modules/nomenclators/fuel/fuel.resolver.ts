import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Fuel } from './fuel.entity';
import { FuelService } from './fuel.service';
import { CreateFuelInput, UpdateFuelInput } from './fuel.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('FuelPage')
export class FuelPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Fuel], { nullable: 'items' })
  items: Fuel[];
}

@Resolver(() => Fuel)
export class FuelResolver {
  constructor(private readonly service: FuelService) {}


  @Query(() => FuelPage, { name: 'getFuel' })
  async getFuel(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => Fuel, { name: 'createFuel' })
  async createFuel(@Args('createFuel') input: CreateFuelInput) {
    return this.service.create(input);
  }

  @Mutation(() => Fuel, { name: 'updateFuel' })
  async updateFuel(@Args('updateFuel') input: UpdateFuelInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeFuel' })
  async removeFuel(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
