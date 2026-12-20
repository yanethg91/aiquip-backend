import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { TechnicalState } from './technical-state.entity';
import { TechnicalStateService } from './technical-state.service';
import { CreateTechnicalStateInput, UpdateTechnicalStateInput } from './technical-state.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('TechnicalStatePage')
export class TechnicalStatePage {
  @Field(() => Int)
  count: number;

  @Field(() => [TechnicalState], { nullable: 'items' })
  items: TechnicalState[];
}

@Resolver(() => TechnicalState)
export class TechnicalStateResolver {
  constructor(private readonly service: TechnicalStateService) {}


  @Query(() => TechnicalStatePage, { name: 'getTechnicalState' })
  async getTechnicalState(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => TechnicalState, { name: 'createTechnicalState' })
  async createTechnicalState(@Args('createTechnicalState') input: CreateTechnicalStateInput) {
    return this.service.create(input);
  }

  @Mutation(() => TechnicalState, { name: 'updateTechnicalState' })
  async updateTechnicalState(@Args('updateTechnicalState') input: UpdateTechnicalStateInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeTechnicalState' })
  async removeTechnicalState(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
