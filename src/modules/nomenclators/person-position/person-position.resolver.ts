import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { PersonPosition } from './person-position.entity';
import { PersonPositionService } from './person-position.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('PersonPositionPage')
export class PersonPositionPage {
  @Field(() => Int)
  count: number;

  @Field(() => [PersonPosition], { nullable: 'items' })
  items: PersonPosition[];
}

@InputType()
export class CreatePersonPositionInput {
  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  position?: string;

  @Field(() => String, { nullable: true })
  email?: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => Boolean, { nullable: true })
  visible?: boolean;

  @Field(() => String, { nullable: true })
  legalPersonId?: string;
}

@InputType()
export class UpdatePersonPositionInput extends PartialType(CreatePersonPositionInput) {
  @Field(() => ID)
  id: string;
}

@Resolver(() => PersonPosition)
export class PersonPositionResolver {
  constructor(private readonly service: PersonPositionService) {}

  /** OJO: la operación se llama getAllPersonPosition pero la raíz es getPersonPosition. */
  @Query(() => PersonPositionPage, { name: 'getPersonPosition' })
  async getPersonPosition(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Query(() => PersonPositionPage, { name: 'findAllPersonPositionPaginationWithDescendants' })
  async findAllPersonPositionPaginationWithDescendants(
    @Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO,
    @Args('legalPersonId', { nullable: true }) legalPersonId?: string,
  ) {
    return this.service.findPaginatedWithDescendants(paginationDto, legalPersonId);
  }

  @Mutation(() => PersonPosition, { name: 'createPersonPosition' })
  async createPersonPosition(@Args('createPersonPosition') input: CreatePersonPositionInput) {
    return this.service.create(input as any);
  }

  @Mutation(() => PersonPosition, { name: 'updatePersonPosition' })
  async updatePersonPosition(@Args('updatePersonPosition') input: UpdatePersonPositionInput) {
    return this.service.update(input as any);
  }

  @Mutation(() => Boolean, { name: 'removePersonPosition' })
  async removePersonPosition(
    @Args('ids', { type: () => [ID], nullable: true }) ids: string[],
    @Args('legalPersonId', { type: () => ID, nullable: true }) legalPersonId?: string,
  ) {
    return this.service.remove(ids ?? [], legalPersonId);
  }
}
