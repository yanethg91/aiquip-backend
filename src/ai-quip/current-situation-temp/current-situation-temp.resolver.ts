import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CurrentSituationTempService } from './current-situation-temp.service';
import { CurrentSituationTemp } from './entities/current-situation-temp.entity';
import { CreateCurrentSituationTempInput } from './dto/create-current-situation-temp.input';
import { UpdateCurrentSituationTempInput } from './dto/update-current-situation-temp.input';

@Resolver(() => CurrentSituationTemp)
export class CurrentSituationTempResolver {
  constructor(
    private readonly currentSituationTempService: CurrentSituationTempService,
  ) {}

  @Mutation(() => CurrentSituationTemp)
  createCurrentSituationTemp(
    @Args('createCurrentSituationTempInput')
    createCurrentSituationTempInput: CreateCurrentSituationTempInput,
  ) {
    return this.currentSituationTempService.create(
      createCurrentSituationTempInput,
    );
  }

  @Query(() => [CurrentSituationTemp], { name: 'currentSituationTemp' })
  findAll() {
    return this.currentSituationTempService.findAll();
  }

  @Query(() => CurrentSituationTemp, { name: 'currentSituationTemp' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.currentSituationTempService.findOne(id);
  }

  @Mutation(() => CurrentSituationTemp)
  updateCurrentSituationTemp(
    @Args('updateCurrentSituationTempInput')
    updateCurrentSituationTempInput: UpdateCurrentSituationTempInput,
  ) {
    return this.currentSituationTempService.update(
      updateCurrentSituationTempInput.id,
      updateCurrentSituationTempInput,
    );
  }

  @Mutation(() => CurrentSituationTemp)
  removeCurrentSituationTemp(@Args('id', { type: () => Int }) id: number) {
    return this.currentSituationTempService.remove(id);
  }
}
