import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PersonPositionService } from './person-position.service';
import { PersonPosition } from './entities/person-position.entity';
import { CreatePersonPositionInput } from './dto/create-person-position.input';
import { UpdatePersonPositionInput } from './dto/update-person-position.input';
import { PersonPositionDto } from './dto/person-position.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PersonPositionPaginationDtoOut } from './dto/pagination-person-position.dto';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';

@Resolver(() => PersonPosition)
export class PersonPositionResolver {
  constructor(
    private readonly service: PersonPositionService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => PersonPositionPaginationDtoOut)
  async getPersonPosition(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<PersonPositionPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => PersonPosition, { name: 'personposition' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.personpositionService.findOne(id);
  //}

  @Mutation(() => PersonPositionDto)
  async createPersonPosition(
    @Args('createPersonPosition')
    personpositionInput: CreatePersonPositionInput,
  ): Promise<PersonPositionDto> {
    return this.mapper.map(
      await this.service.createPersonPosition(personpositionInput),
      PersonPosition,
      PersonPositionDto,
    );
  }

  @Mutation(() => PersonPositionDto)
  async updatePersonPosition(
    @Args('updatePersonPosition')
    personpositionInput: UpdatePersonPositionInput,
  ): Promise<PersonPositionDto> {
    return this.mapper.map(
      await this.service.updatePersonPosition(personpositionInput),
      PersonPosition,
      PersonPositionDto,
    );
  }

  @Mutation(() => Boolean)
  async removePersonPosition(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
