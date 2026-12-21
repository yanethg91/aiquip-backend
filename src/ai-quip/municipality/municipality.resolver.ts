/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Args, ID, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MunicipalityService } from './municipality.service';
import { Municipality } from './entities/municipality.entity';
import { CreateMunicipalityInput } from './dto/create-municipality.input';
import { UpdateMunicipalityInput } from './dto/update-municipality.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Municipality)
export class MunicipalityResolver {
  constructor(private readonly municipalityService: MunicipalityService) {}

  @Mutation(() => Municipality)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('municipality_create')
  createMunicipality(
    @Args('createMunicipalityInput')
    createMunicipalityInput: CreateMunicipalityInput,
  ) {
    return this.municipalityService.create(createMunicipalityInput);
  }

  @Query(() => [Municipality], { name: 'municipality' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('municipality_list')
  findAll() {
    return this.municipalityService.findAll();
  }

  @Query(() => Municipality, { name: 'municipality' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('municipality_one')
  findOne(@Args('id', { type: () => Int }) id: string) {
    return this.municipalityService.findOne(id);
  }

  @Mutation(() => Municipality)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('municipality_update')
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
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('municipality_delete')
  removeMunicipality(@Args('id', { type: () => Int }) id: string) {
    return this.municipalityService.remove(id);
  }
}
