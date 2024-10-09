import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MunicipalityService } from './municipality.service';
import { Municipality } from './entities/municipality.entity';
import { CreateMunicipalityInput } from './dto/create-municipality.input';
import { UpdateMunicipalityInput } from './dto/update-municipality.input';

@Resolver(() => Municipality)
export class MunicipalityResolver {
  constructor(private readonly municipalityService: MunicipalityService) {}

  @Mutation(() => Municipality)
  createMunicipality(
    @Args('createMunicipalityInput')
    createMunicipalityInput: CreateMunicipalityInput,
  ) {
    return this.municipalityService.create(createMunicipalityInput);
  }

  @Query(() => [Municipality], { name: 'municipality' })
  findAll() {
    return this.municipalityService.findAll();
  }

  @Query(() => Municipality, { name: 'municipality' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.municipalityService.findOne(id);
  }

  @Mutation(() => Municipality)
  updateMunicipality(
    @Args('updateMunicipalityInput')
    updateMunicipalityInput: UpdateMunicipalityInput,
  ) {
    return this.municipalityService.update(
      updateMunicipalityInput.id,
      updateMunicipalityInput,
    );
  }

  @Mutation(() => Municipality)
  removeMunicipality(@Args('id', { type: () => Int }) id: number) {
    return this.municipalityService.remove(id);
  }
}
