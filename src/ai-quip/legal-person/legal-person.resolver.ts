import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonService } from './legal-person.service';
import { LegalPerson } from './entities/legal-person.entity';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { UpdateLegalPersonInput } from './dto/update-legal-person.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { LegalPersonDto } from './dto/legal-person.dto';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => LegalPerson)
export class LegalPersonResolver {
  constructor(
    private readonly service: LegalPersonService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonPaginationDtoOut, {
    name: 'findAllPaginationLegalPerson',
  })
  async getAllLegalPersons(
    @Args('paginationDto')
    paginationDto: PaginateDTO,
  ) {
    return this.service.findAll(paginationDto);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonParent',
  })
  findLegalPersonBranch(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonBranch(legalPersonId);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonChildrens',
  })
  findLegalPersonChildrens(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonFullChildrens(legalPersonId);
  }

  @Query(() => LegalPerson, {
    name: 'findLegalPersonForSync',
  })
  findLegalPersonForSync(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson> {
    return this.service.findLegalPersonForSync(legalPersonId);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonInmediateChilds',
  })
  findLegalPersonInmediateChilds(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonInmediateChilds(legalPersonId);
  }

  //Get many legal people names by ids
  @Query(() => String)
  async getManyLegalPeopleNames(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<string> {
    const names = await this.service.findManyLegalPeopleNamesByIds(ids);
    return names;
  }

  // @Query(() => LegalPersonPaginationDtoOut)
  // async getLegalPerson(
  //   @Args('paginationDto')
  //   pagination: PaginateDTO,
  // ): Promise<LegalPersonPaginationDtoOut> {
  //   return await this.service.findAllPagination(pagination);
  // }

  /*
  * @Mutation(() => LegalPersonDto)
  async createLegalPerson(
    @Args('createLegalPerson')
    legalPersonInput: CreateLegalPersonInput,
  ): Promise<LegalPersonDto> {
    return await this.service.createLegalPerson(legalPersonInput);
  }
  * */

  // @Mutation(() => LegalPerson)
  // async updateLegalPerson(
  //   @Args('updateLegalPerson')
  //   legalPersonInput: UpdateLegalPersonInput,
  // ): Promise<LegalPersonDto> {
  //   return await this.service.updateLegalPerson(legalPersonInput);
  // }

  @Mutation(() => Boolean)
  async removeLegalPerson(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
