import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PersonPositionService } from './person-position.service';
import { PersonPosition } from './entities/person-position.entity';
import { CreatePersonPositionInput } from './dto/create-person-position.input';
import { UpdatePersonPositionInput } from './dto/update-person-position.input';
import { PersonPositionDto } from './dto/person-position.dto';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PersonPositionPaginationDtoOut } from './dto/pagination-person-position.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => PersonPosition)
export class PersonPositionResolver {
  constructor(
    private readonly service: PersonPositionService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => PersonPositionPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('person_position_list')
  async getPersonPosition(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<PersonPositionPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => PersonPositionPaginationDtoOut, {
    name: 'findAllPersonPositionPaginationWithDescendants',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('person_position_descendants')
  async findAllWithDescendants(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('legalPersonId', { type: () => String }) legalPersonId: string,
  ): Promise<PersonPositionPaginationDtoOut> {
    return await this.service.findAllPaginationWithDescendants(
      pagination,
      legalPersonId,
    );
  }

  //@Query(() => PersonPosition, { name: 'personposition' })
  //findOne(@Args('id', { type: () => Int }) id: string) {
  //  return this.personpositionService.findOne(id);
  //}

  @Mutation(() => PersonPositionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('person_position_create')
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
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('person_position_update')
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
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('person_position_delete')
  async removePersonPosition(
    @Args('ids', { type: () => [String] })
    input: string[],
    @Args('legalPersonId', { type: () => String })
    legalPersonId: string,
  ): Promise<boolean> {
    await this.service.remove(input, legalPersonId);
    return true;
  }
}
