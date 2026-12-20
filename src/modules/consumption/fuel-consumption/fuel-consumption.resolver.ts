import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { FuelConsumption } from './fuel-consumption.entity';
import { FuelConsumptionService } from './fuel-consumption.service';
import { CreateFuelConsumptionInput, UpdateFuelConsumptionInput } from './fuel-consumption.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('FuelConsumptionPage')
export class FuelConsumptionPage {
  @Field(() => Int)
  count: number;

  @Field(() => [FuelConsumption], { nullable: 'items' })
  items: FuelConsumption[];
}

@Resolver(() => FuelConsumption)
export class FuelConsumptionResolver {
  constructor(private readonly service: FuelConsumptionService) {}


  @Query(() => FuelConsumptionPage, { name: 'getFuelConsumption' })
  async getFuelConsumption(
    @Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO,
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
  ) {
    return this.service.findPaginated(paginateDto ?? paginationDto);
  }

  @Query(() => FuelConsumptionPage, { name: 'fuelConsumptionRecords' })
  async fuelConsumptionRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => FuelConsumption, { name: 'createFuelConsumption' })
  async createFuelConsumption(@Args('createFuelConsumption') input: CreateFuelConsumptionInput) {
    return this.service.create(input);
  }

  @Mutation(() => FuelConsumption, { name: 'updateFuelConsumption' })
  async updateFuelConsumption(@Args('updateFuelConsumption') input: UpdateFuelConsumptionInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeFuelConsumption' })
  async removeFuelConsumption(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  @Mutation(() => Boolean, { name: 'deleteFuelConsumption' })
  async deleteFuelConsumption(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
