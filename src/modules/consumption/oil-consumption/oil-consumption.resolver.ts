import { Args, Field, ID, InputType, Mutation, Query, Resolver } from '@nestjs/graphql';
import { OilConsumptionTable, OilConsumptionRange, CreateOilConsumptionRangeInput, UpdateOilConsumptionRangeInput } from './oil-consumption.entity';
import { OilConsumptionService } from './oil-consumption.service';

@InputType('CreateOilConsumptionTableInput')
export class CreateOilConsumptionTableInput {
  @Field(() => String, { nullable: true })
  type?: string;
}

@Resolver(() => OilConsumptionTable)
export class OilConsumptionResolver {
  constructor(private readonly service: OilConsumptionService) {}

  @Query(() => [OilConsumptionTable], { name: 'getOilConsumptionTables', nullable: 'itemsAndList' })
  async getOilConsumptionTables() {
    return this.service.getTables();
  }

  @Mutation(() => OilConsumptionRange, { name: 'createOilConsumptionRange' })
  async createOilConsumptionRange(@Args('input') input: CreateOilConsumptionRangeInput) {
    return this.service.createRange(input);
  }

  @Mutation(() => OilConsumptionRange, { name: 'updateOilConsumptionRange' })
  async updateOilConsumptionRange(@Args('input') input: UpdateOilConsumptionRangeInput) {
    return this.service.updateRange(input as any);
  }

  @Mutation(() => Boolean, { name: 'removeOilConsumptionRange' })
  async removeOilConsumptionRange(@Args('id', { type: () => ID }) id: string) {
    return this.service.removeRange(id);
  }
}
