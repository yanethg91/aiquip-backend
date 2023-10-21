import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonType } from './entities/legal-person-type.entity';
import { CreateLegalPersonTypeInput } from './dto/create-legal-person-type.input';
import { UpdateLegalPersonTypeInput } from './dto/update-legal-person-type.input';

@Resolver(() => LegalPersonType)
export class LegalPersonTypeResolver {
  constructor(private readonly legalPersonTypeService: LegalPersonTypeService) {}

  @Mutation(() => LegalPersonType)
  createLegalPersonType(@Args('createLegalPersonTypeInput') createLegalPersonTypeInput: CreateLegalPersonTypeInput) {
    return this.legalPersonTypeService.create(createLegalPersonTypeInput);
  }

  @Query(() => [LegalPersonType], { name: 'legalPersonType' })
  findAll() {
    return this.legalPersonTypeService.findAll();
  }

  @Query(() => LegalPersonType, { name: 'legalPersonType' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonTypeService.findOne(id);
  }

  @Mutation(() => LegalPersonType)
  updateLegalPersonType(@Args('updateLegalPersonTypeInput') updateLegalPersonTypeInput: UpdateLegalPersonTypeInput) {
    return this.legalPersonTypeService.update(updateLegalPersonTypeInput.id, updateLegalPersonTypeInput);
  }

  @Mutation(() => LegalPersonType)
  removeLegalPersonType(@Args('id', { type: () => Int }) id: number) {
    return this.legalPersonTypeService.remove(id);
  }
}
