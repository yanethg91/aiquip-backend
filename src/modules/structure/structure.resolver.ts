import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { Structure, StructurePaginated } from './structure.entity';

@InputType('IPaginateDTO')
export class IPaginateStructureInput {
  @Field(() => Number, { nullable: true })
  skip?: number;

  @Field(() => Number, { nullable: true })
  take?: number;
}
import { StructureService } from './structure.service';

@InputType()
export class CreateStructureInput {
  @Field(() => String, { nullable: true })
  parentId?: string;

  @Field(() => String, { nullable: true })
  organizationId?: string;

  @Field(() => String, { nullable: true })
  attendedById?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  legalPersonId?: string;
}

@InputType()
export class UpdateStructureInput extends PartialType(CreateStructureInput) {
  @Field(() => ID)
  id: string;
}

@Resolver(() => Structure)
export class StructureResolver {
  constructor(private readonly structureService: StructureService) {}

  /** Paginación con meta.totalItems/totalPages que espera el cliente 'structure'. */
  @Query(() => StructurePaginated, { name: 'findAllPaginationStructure' })
  async findAllPaginationStructure(@Args('page', { nullable: true }) page?: IPaginateStructureInput) {
    return this.structureService.findPaginated(page);
  }

  /** ID de organización asociado a una entidad legal. */
  @Query(() => String, { name: 'organizationIdByLegalPerson', nullable: true })
  async organizationIdByLegalPerson(@Args('legalPersonId') legalPersonId: string) {
    return this.structureService.organizationIdByLegalPerson(legalPersonId);
  }


@Mutation(() => Structure, { name: 'createStructure' })
  async createStructure(@Args('createStructure') input: CreateStructureInput) {
    return this.structureService.create(input as any);
  }

  @Mutation(() => Structure, { name: 'updateStructure' })
  async updateStructure(@Args('updateStructure') input: UpdateStructureInput) {
    return this.structureService.update(input as any);
  }

  @Mutation(() => Boolean, { name: 'deleteStructure' })
  async deleteStructure(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.structureService.remove(ids ?? []);
  }
}
