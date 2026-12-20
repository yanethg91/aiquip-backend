import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Model } from './model.entity';
import { ModelService } from './model.service';
import { CreateModelInput, UpdateModelInput } from './model.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ModelPage')
export class ModelPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Model], { nullable: 'items' })
  items: Model[];
}

@Resolver(() => Model)
export class ModelResolver {
  constructor(private readonly service: ModelService) {}


  @Query(() => ModelPage, { name: 'getModel' })
  async getModel(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

    @Query(() => ModelPage, { name: 'findAllByBrandId' })
  async findAllByBrandId(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('brandId', { nullable: true }) brandId?: string,
  ) {
    return this.service['findAllPagination'](paginationDto, [
      (qb) => {
        if (brandId) qb.andWhere('model.brandId = :brandId', { brandId });
      },
    ]);
  }

  @Query(() => String, { name: 'getModelCodeByName', nullable: true })
  async getModelCodeByName(@Args('name') name: string): Promise<string | null> {
    const m = await this.service['repo'].findOne({ where: { name } });
    return m?.code ?? null;
  }

@Mutation(() => Model, { name: 'createModel' })
  async createModel(@Args('createModel') input: CreateModelInput) {
    return this.service.create(input);
  }

  @Mutation(() => Model, { name: 'updateModel' })
  async updateModel(@Args('updateModel') input: UpdateModelInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeModel' })
  async removeModel(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
