import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';
import { CreateLegalPersonRegistryInput } from './dto/create-legal-person-registry.input';
import { UpdateLegalPersonRegistryInput } from './dto/update-legal-person-registry.input';

@Resolver(() => LegalPersonRegistry)
export class LegalPersonRegistryResolver {
  constructor(private readonly legalPersonRegistryService: LegalPersonRegistryService) {}

  @Mutation(() => LegalPersonRegistry)
  createLegalPersonRegistry(@Args('createLegalPersonRegistryInput') createLegalPersonRegistryInput: CreateLegalPersonRegistryInput) {
    return this.legalPersonRegistryService.create(createLegalPersonRegistryInput);
  }

  @Query(() => [LegalPersonRegistry], { name: 'legalPersonRegistry' })
  findAll() {
    return this.legalPersonRegistryService.findAll();
  }

  @Query(() => LegalPersonRegistry, { name: 'legalPersonRegistry' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonRegistryService.findOne(id);
  }

  @Mutation(() => LegalPersonRegistry)
  updateLegalPersonRegistry(@Args('updateLegalPersonRegistryInput') updateLegalPersonRegistryInput: UpdateLegalPersonRegistryInput) {
    return this.legalPersonRegistryService.update(updateLegalPersonRegistryInput.id, updateLegalPersonRegistryInput);
  }

  @Mutation(() => LegalPersonRegistry)
  removeLegalPersonRegistry(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonRegistryService.remove(id);
  }
}
