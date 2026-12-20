import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Uom } from './uom.entity';
import { UomService } from './uom.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';

@InputType('CreateUomInput')
export class CreateUomInput {
  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  symbol?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  uomSystemId?: string;
}

@InputType('UpdateUomInput')
export class UpdateUomInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  symbol?: string;

  @Field(() => String, { nullable: true })
  description?: string;
}

@ObjectType('UomPage')
export class UomPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Uom], { nullable: 'items' })
  items: Uom[];
}

@Resolver(() => Uom)
export class UomResolver {
  constructor(private readonly service: UomService) {}

  @Query(() => UomPage, { name: 'getUom' })
  async getUom(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Uom, { name: 'createUom' })
  async createUom(@Args('input') input: CreateUomInput) {
    return this.service.create(input);
  }

  @Mutation(() => Uom, { name: 'updateUom' })
  async updateUom(@Args('input') input: UpdateUomInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteUom' })
  async deleteUom(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
