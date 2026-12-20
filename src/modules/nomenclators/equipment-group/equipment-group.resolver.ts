import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { EquipmentGroup } from './equipment-group.entity';
import { EquipmentGroupService } from './equipment-group.service';
import { CreateEquipmentGroupInput, UpdateEquipmentGroupInput } from './equipment-group.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EquipmentGroupPage')
export class EquipmentGroupPage {
  @Field(() => Int)
  count: number;

  @Field(() => [EquipmentGroup], { nullable: 'items' })
  items: EquipmentGroup[];
}

@Resolver(() => EquipmentGroup)
export class EquipmentGroupResolver {
  constructor(private readonly service: EquipmentGroupService) {}


  @Query(() => EquipmentGroupPage, { name: 'getEquipmentGroup' })
  async getEquipmentGroup(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => EquipmentGroup, { name: 'createEquipmentGroup' })
  async createEquipmentGroup(@Args('createEquipmentGroup') input: CreateEquipmentGroupInput) {
    return this.service.create(input);
  }

  @Mutation(() => EquipmentGroup, { name: 'updateEquipmentGroup' })
  async updateEquipmentGroup(@Args('updateEquipmentGroup') input: UpdateEquipmentGroupInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeEquipmentGroup' })
  async removeEquipmentGroup(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
