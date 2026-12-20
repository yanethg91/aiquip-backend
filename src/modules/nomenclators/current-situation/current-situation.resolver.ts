import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { CurrentSituation } from './current-situation.entity';
import { CurrentSituationService } from './current-situation.service';
import { CreateCurrentSituationInput, UpdateCurrentSituationInput } from './current-situation.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('CurrentSituationPage')
export class CurrentSituationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [CurrentSituation], { nullable: 'items' })
  items: CurrentSituation[];
}

@Resolver(() => CurrentSituation)
export class CurrentSituationResolver {
  constructor(private readonly service: CurrentSituationService) {}


  @Query(() => CurrentSituationPage, { name: 'getCurrentSituation' })
  async getCurrentSituation(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => CurrentSituation, { name: 'createCurrentSituation' })
  async createCurrentSituation(@Args('createCurrentSituation') input: CreateCurrentSituationInput) {
    return this.service.create(input);
  }

  @Mutation(() => CurrentSituation, { name: 'updateCurrentSituation' })
  async updateCurrentSituation(@Args('updateCurrentSituation') input: UpdateCurrentSituationInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeCurrentSituation' })
  async removeCurrentSituation(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
