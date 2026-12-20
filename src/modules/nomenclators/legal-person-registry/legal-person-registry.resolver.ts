import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonRegistry } from './legal-person-registry.entity';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { CreateLegalPersonRegistryInput, UpdateLegalPersonRegistryInput } from './legal-person-registry.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('LegalPersonRegistryPage')
export class LegalPersonRegistryPage {
  @Field(() => Int)
  count: number;

  @Field(() => [LegalPersonRegistry], { nullable: 'items' })
  items: LegalPersonRegistry[];
}

@Resolver(() => LegalPersonRegistry)
export class LegalPersonRegistryResolver {
  constructor(private readonly service: LegalPersonRegistryService) {}


  @Query(() => LegalPersonRegistryPage, { name: 'getLegalPersonRegistry' })
  async getLegalPersonRegistry(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => LegalPersonRegistry, { name: 'createLegalPersonRegistry' })
  async createLegalPersonRegistry(@Args('createLegalPersonRegistry') input: CreateLegalPersonRegistryInput) {
    return this.service.create(input);
  }

  @Mutation(() => LegalPersonRegistry, { name: 'updateLegalPersonRegistry' })
  async updateLegalPersonRegistry(@Args('updateLegalPersonRegistry') input: UpdateLegalPersonRegistryInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteLegalPersonRegistry' })
  async deleteLegalPersonRegistry(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
