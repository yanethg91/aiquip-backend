import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { EquipmentStandard } from './equipment-standard.entity';
import { Uom } from '../../uom/uom.entity';
import { Equipment } from '../../equipment/equipment.entity';
import { EquipmentStandardService } from './equipment-standard.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EquipmentStandardPage')
export class EquipmentStandardPage {
  @Field(() => Int, { nullable: true })
  count?: number;

  @Field(() => [EquipmentStandard], { nullable: 'itemsAndList' })
  items?: EquipmentStandard[];

  // Campos de detalle para la raíz findOneEquipmentStandard(id)
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  capacity?: string;

  @Field(() => String, { nullable: true })
  type?: string;

  @Field(() => String, { nullable: true })
  operationDescription?: string;

  @Field(() => Uom, { nullable: true })
  uom?: any;

  @Field(() => [Equipment], { nullable: 'itemsAndList' })
  selectedEquipments?: any[];
}

@InputType()
export class CreateEquipmentStandardInput {
  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  capacity?: string;

  @Field(() => String, { nullable: true })
  type?: string;

  @Field(() => String, { nullable: true })
  operationDescription?: string;

  @Field(() => String, { nullable: true })
  uomId?: string;

  @Field(() => [String], { nullable: 'itemsAndList' })
  selectedEquipments?: string[];
}

@InputType()
export class UpdateEquipmentStandardInput extends PartialType(CreateEquipmentStandardInput) {
  @Field(() => ID)
  id: string;
}

@Resolver(() => EquipmentStandard)
export class EquipmentStandardResolver {
  constructor(private readonly service: EquipmentStandardService) {}

  @Query(() => EquipmentStandardPage, { name: 'findAllEquipmentStandardPagination' })
  async findAllEquipmentStandardPagination(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** Raíz doble: por paginateDto (listado filtrado) o por id (detalle). */
  @Query(() => EquipmentStandardPage, { name: 'findOneEquipmentStandard' })
  async findOneEquipmentStandard(
    @Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO,
    @Args('id', { type: () => String, nullable: true }) id?: string,
  ) {
    if (id) {
      const item = await this.service.findOneById(id);
      return {
        count: item ? 1 : 0,
        items: item ? [item] : [],
        id: item?.id,
        code: item?.code,
        capacity: item?.capacity,
        type: item?.type,
        operationDescription: item?.operationDescription,
        uom: item?.uom,
        selectedEquipments: item?.selectedEquipments,
      };
    }
    return this.service.findPaginated(paginateDto);
  }

  @Query(() => [EquipmentStandard], { name: 'findEquipmentStandardByIds', nullable: 'itemsAndList' })
  async findEquipmentStandardByIds(@Args('ids', { type: () => [String] }) ids: string[]) {
    return this.service.findByIds(ids);
  }

  @Query(() => EquipmentStandard, { name: 'findOneByOperationDescription', nullable: true })
  async findOneByOperationDescription(@Args('operationDescription') operationDescription: string) {
    return this.service.findOneByOperationDescription(operationDescription);
  }

  @Query(() => Boolean, { name: 'existsEquipmentStandardByCode' })
  async existsEquipmentStandardByCode(
    @Args('code') code: string,
    @Args('excludedId', { type: () => String, nullable: true }) excludedId?: string,
  ) {
    return this.service.existsByCode(code, excludedId);
  }

  @Mutation(() => Boolean, { name: 'createEquipmentStandard' })
  async createEquipmentStandard(@Args('createEquipmentStandardInput') createEquipmentStandardInput: CreateEquipmentStandardInput) {
    return this.service.createStandard(createEquipmentStandardInput as any);
  }

  @Mutation(() => Boolean, { name: 'updateEquipmentStandard' })
  async updateEquipmentStandard(@Args('updateEquipmentStandardInput') updateEquipmentStandardInput: UpdateEquipmentStandardInput) {
    return this.service.updateStandard(updateEquipmentStandardInput as any);
  }

  @Mutation(() => Boolean, { name: 'removeEquipmentStandard' })
  async removeEquipmentStandard(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
