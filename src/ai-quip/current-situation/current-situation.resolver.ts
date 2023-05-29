import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CurrentSituationService } from './current-situation.service';
import { CurrentSituation } from './entities/current-situation.entity';
import { CreateCurrentSituationInput } from './dto/create-current-situation.input';
import { UpdateCurrentSituationInput } from './dto/update-current-situation.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { CurrentSituationDto } from './dto/current-sittuation.dto';
import { CurrentSituationPaginationDtoOut } from './dto/pagination-current-situation.dto';

@Resolver(() => CurrentSituation)
export class CurrentSituationResolver {
  constructor(
    private readonly service: CurrentSituationService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => CurrentSituationPaginationDtoOut)
  async getCurrentSituation(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<CurrentSituationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => CurrentSituation, { name: 'currentsituation' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.currentsituationService.findOne(id);
  //}

  @Mutation(() => CurrentSituationDto)
  async createCurrentSituation(
    @Args('createCurrentSituation')
    currentsituationInput: CreateCurrentSituationInput,
  ): Promise<CurrentSituationDto> {
    return this.mapper.map(
      await this.service.createCurrentSituation(currentsituationInput),
      CurrentSituation,
      CurrentSituationDto,
    );
  }

  @Mutation(() => CurrentSituationDto)
  async updateCurrentSituation(
    @Args('updateCurrentSituation')
    currentsituationInput: UpdateCurrentSituationInput,
  ): Promise<CurrentSituationDto> {
    return this.mapper.map(
      await this.service.updateCurrentSituation(currentsituationInput),
      CurrentSituation,
      CurrentSituationDto,
    );
  }

  @Mutation(() => Boolean)
  async removeCurrentSituation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
