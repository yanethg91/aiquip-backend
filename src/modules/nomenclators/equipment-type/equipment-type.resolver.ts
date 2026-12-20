import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { EquipmentType } from './equipment-type.entity';
import { EquipmentTypeService } from './equipment-type.service';
import { CreateEquipmentTypeInput, UpdateEquipmentTypeInput } from './equipment-type.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EquipmentTypePage')
export class EquipmentTypePage {
  @Field(() => Int)
  count: number;

  @Field(() => [EquipmentType], { nullable: 'items' })
  items: EquipmentType[];
}

@Resolver(() => EquipmentType)
export class EquipmentTypeResolver {
  constructor(private readonly service: EquipmentTypeService) {}


  @Query(() => EquipmentTypePage, { name: 'getEquipmentType' })
  async getEquipmentType(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO,
  ) {
    return this.service.findPaginated(paginationDto ?? paginateDto);
  }

    @Query(() => String, { name: 'getEquipmentTypeCodeByName', nullable: true })
  async getEquipmentTypeCodeByName(@Args('name') name: string): Promise<string | null> {
    const et = await this.service['repo'].findOne({ where: { name } });
    return et?.code ?? null;
  }

@Mutation(() => EquipmentType, { name: 'createEquipmentType' })
  async createEquipmentType(@Args('createEquipmentType') input: CreateEquipmentTypeInput) {
    return this.service.create(input);
  }

  @Mutation(() => EquipmentType, { name: 'updateEquipmentType' })
  async updateEquipmentType(@Args('updateEquipmentType') input: UpdateEquipmentTypeInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeEquipmentType' })
  async removeEquipmentType(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
