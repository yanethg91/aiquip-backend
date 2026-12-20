import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { TireBattery } from './tire-battery.entity';
import { TireBatteryService } from './tire-battery.service';
import { CreateTireBatteryInput, UpdateTireBatteryInput } from './tire-battery.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('TireBatteryPage')
export class TireBatteryPage {
  @Field(() => Int)
  count: number;

  @Field(() => [TireBattery], { nullable: 'items' })
  items: TireBattery[];
}

@Resolver(() => TireBattery)
export class TireBatteryResolver {
  constructor(private readonly service: TireBatteryService) {}

  @Query(() => TireBatteryPage, { name: 'tireBatteryRecords' })
  async tireBatteryRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => TireBattery, { name: 'createTireBattery' })
  async createTireBattery(@Args('input') input: CreateTireBatteryInput) {
    return this.service.create(input);
  }

  @Mutation(() => TireBattery, { name: 'updateTireBattery' })
  async updateTireBattery(@Args('input') input: UpdateTireBatteryInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteTireBattery' })
  async deleteTireBattery(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
