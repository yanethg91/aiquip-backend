import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import { CreateDowngradeComponentInput } from './dto/create-downgrade-component.input';
import { UpdateDowngradeComponentInput } from './dto/update-downgrade-component.input';

@Resolver(() => DowngradeComponent)
export class DowngradeComponentResolver {
  constructor(private readonly downgradeComponentService: DowngradeComponentService) {}

  @Mutation(() => DowngradeComponent)
  createDowngradeComponent(@Args('createDowngradeComponentInput') createDowngradeComponentInput: CreateDowngradeComponentInput) {
    return this.downgradeComponentService.create(createDowngradeComponentInput);
  }

  @Query(() => [DowngradeComponent], { name: 'downgradeComponent' })
  findAll() {
    return this.downgradeComponentService.findAll();
  }

  @Query(() => DowngradeComponent, { name: 'downgradeComponent' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.downgradeComponentService.findOne(id);
  }

  @Mutation(() => DowngradeComponent)
  updateDowngradeComponent(@Args('updateDowngradeComponentInput') updateDowngradeComponentInput: UpdateDowngradeComponentInput) {
    return this.downgradeComponentService.update(updateDowngradeComponentInput.id, updateDowngradeComponentInput);
  }

  @Mutation(() => DowngradeComponent)
  removeDowngradeComponent(@Args('id', { type: () => Int }) id: number) {
    return this.downgradeComponentService.remove(id);
  }
}
