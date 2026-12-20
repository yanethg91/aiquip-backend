import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { InvEquipment } from './inv-equipment.entity';
import { InvEquipmentService } from './inv-equipment.service';
import { CreateInvEquipmentInput, UpdateInvEquipmentInput } from './inv-equipment.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('InvEquipmentPage')
export class InvEquipmentPage {
  @Field(() => Int)
  count: number;

  @Field(() => [InvEquipment], { nullable: 'items' })
  items: InvEquipment[];
}

@Resolver(() => InvEquipment)
export class InvEquipmentResolver {
  constructor(private readonly service: InvEquipmentService) {}

  @Query(() => InvEquipmentPage, { name: 'invEquipmentRecords' })
  async invEquipmentRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => InvEquipment, { name: 'createInvEquipment' })
  async createInvEquipment(@Args('input') input: CreateInvEquipmentInput) {
    return this.service.create(input);
  }

  @Mutation(() => InvEquipment, { name: 'updateInvEquipment' })
  async updateInvEquipment(@Args('input') input: UpdateInvEquipmentInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteInvEquipment' })
  async deleteInvEquipment(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
