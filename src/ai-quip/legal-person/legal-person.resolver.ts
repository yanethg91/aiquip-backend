import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { LegalPersonService } from './legal-person.service';
import { LegalPerson } from './entities/legal-person.entity';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { UpdateLegalPersonInput } from './dto/update-legal-person.input';

@Resolver(() => LegalPerson)
export class LegalPersonResolver {
  constructor(private readonly legalPersonService: LegalPersonService) {}

  @Mutation(() => LegalPerson)
  createLegalPerson(@Args('createLegalPersonInput') createLegalPersonInput: CreateLegalPersonInput) {
    return this.legalPersonService.create(createLegalPersonInput);
  }

  @Query(() => [LegalPerson], { name: 'legalPerson' })
  findAll() {
    return this.legalPersonService.findAll();
  }

  @Query(() => LegalPerson, { name: 'legalPerson' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonService.findOne(id);
  }

  @Mutation(() => LegalPerson)
  updateLegalPerson(@Args('updateLegalPersonInput') updateLegalPersonInput: UpdateLegalPersonInput) {
    return this.legalPersonService.update(updateLegalPersonInput.id, updateLegalPersonInput);
  }

  @Mutation(() => LegalPerson)
  removeLegalPerson(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonService.remove(id);
  }
}
