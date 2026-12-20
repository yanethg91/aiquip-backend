import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Municipality } from './municipality.entity';
import { MunicipalityService } from './municipality.service';
import { CreateMunicipalityInput, UpdateMunicipalityInput } from './municipality.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('MunicipalityPage')
export class MunicipalityPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Municipality], { nullable: 'items' })
  items: Municipality[];
}

@Resolver(() => Municipality)
export class MunicipalityResolver {
  constructor(private readonly service: MunicipalityService) {}


  @Query(() => MunicipalityPage, { name: 'municipality' })
  async municipality(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Municipality, { name: 'createMunicipality' })
  async createMunicipality(@Args('createMunicipality') input: CreateMunicipalityInput) {
    return this.service.create(input);
  }

  @Mutation(() => Municipality, { name: 'updateMunicipality' })
  async updateMunicipality(@Args('updateMunicipality') input: UpdateMunicipalityInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMunicipality' })
  async deleteMunicipality(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
