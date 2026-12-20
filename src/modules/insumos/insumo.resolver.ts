import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Insumo, InsumoPrice } from './insumo.entity';
import { InsumoService } from './insumo.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';

@ObjectType('InsumoPage')
export class InsumoPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Insumo], { nullable: 'items' })
  items: Insumo[];
}

@InputType('CreateInsumoItemInput')
export class CreateInsumoItemInput {
  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  classification?: string;

  @Field(() => Number, { nullable: true })
  price?: number;

  @Field(() => String, { nullable: true })
  startDate?: string;
}

@InputType('CreateInsumosBatchInput')
export class CreateInsumosBatchInput {
  @Field(() => [CreateInsumoItemInput], { nullable: 'itemsAndList' })
  items?: CreateInsumoItemInput[];
}

@InputType('CreateInsumoInput')
export class CreateInsumoInput {
  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  classification?: string;

  @Field(() => Number, { nullable: true })
  currentPrice?: number;
}

@InputType('UpdateInsumoInput')
export class UpdateInsumoInput {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: true })
  classification?: string;
}

@InputType('CreateInsumoPriceInput')
export class CreateInsumoPriceInput {
  @Field(() => ID)
  insumoId: string;

  @Field(() => Number)
  price: number;

  @Field(() => String)
  startDate: string;
}

@Resolver(() => Insumo)
export class InsumoResolver {
  constructor(private readonly service: InsumoService) {}

  @Query(() => InsumoPage, { name: 'getInsumo' })
  async getInsumo(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => [Insumo], { name: 'createInsumosFromNomenclators', nullable: 'itemsAndList' })
  async createInsumosFromNomenclators(@Args('input') input: CreateInsumosBatchInput) {
    return this.service.createFromNomenclators({ items: input.items as any[] } as any);
  }

  @Mutation(() => Insumo, { name: 'updateInsumo', nullable: true })
  async updateInsumo(@Args('updateInsumo') input: UpdateInsumoInput) {
    return this.service.update(input as any);
  }

  @Mutation(() => Boolean, { name: 'removeInsumo' })
  async removeInsumo(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  @Query(() => [InsumoPrice], { name: 'getInsumoPrices', nullable: 'itemsAndList' })
  async getInsumoPrices(@Args('insumoId') insumoId: string) {
    return this.service.getPrices(insumoId);
  }

  @Mutation(() => InsumoPrice, { name: 'addInsumoPrice' })
  async addInsumoPrice(@Args('input') input: CreateInsumoPriceInput) {
    return this.service.addPrice(input as any);
  }

  @Mutation(() => Boolean, { name: 'removeInsumoPrice' })
  async removeInsumoPrice(@Args('id', { type: () => ID }) id: string) {
    return this.service.removePrice(id);
  }
}
