import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonService } from './legal-person.service';
import { LegalPerson } from './entities/legal-person.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { ISelect, PaginateDTO } from '@ai-package/nest-common';
import { LegalPersonEquipmentCountModel } from './model/legal-person-equipment-count.model';
import { LegalPersonPaginationRequestsDto } from './dto/legal-person-pagination-requests.dto';
import { LegalPersonCombinedRequestsPaginationDto } from './dto/legal-person-combined-requests-pagination.dto';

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

  @Query(() => LegalPersonPaginationDtoOut, { name: 'findAllExceptNation' })
  async findAllExceptNation(@Args('paginationDto') paginationDto: PaginateDTO) {
    return this.service.findAllExceptNation(paginationDto);
  }

  @Query(() => LegalPersonPaginationRequestsDto, {
    name: 'findAllPaginateLPBranchRequestsTransferTechnicalDowngrades',
  })
  async findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
    @Args('id') id: string,
    @Args('requestType') requestType: string,
    @Args('paginationDto') paginationDto: PaginateDTO,
  ) {
    return this.service.findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
      id,
      requestType,
      paginationDto,
    );
  }

  @Query(() => LegalPersonCombinedRequestsPaginationDto, {
    name: 'findAllTransferDischargeRequests',
  })
  async findAllTransferDischargeRequests(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
    @Args('includeChildren') includeChildren?: boolean,
  ) {
    let legalPersons: LegalPerson[] = [];
    const legalPersonFullIds: string[] = [];
    if (legalPersonIds && legalPersonIds.length > 0) {
      if (includeChildren == true) {
        legalPersons = legalPersons.concat(
          await this.service.findLegalPersonFullChildrens(legalPersonIds),
        );
      } else {
        for (let i = 0; i < legalPersonIds.length; i++) {
          legalPersons = legalPersons.concat(
            await this.service.findLegalPersonForSync(legalPersonIds[i]),
          );
        }
      }
      for (const legalPerson of legalPersons) {
        legalPersonFullIds.push(legalPerson.id);
      }
    }

    return this.service.findAllTransferDischargeRequests(
      legalPersonFullIds,
      pagination,
    );
  }

  @Query(() => LegalPerson, { name: 'findOneLegalPersonById', nullable: true })
  async findOneById(@Args('id') id: string): Promise<LegalPerson | null> {
    return this.service.findOneById(id);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonParent',
  })
  findLegalPersonBranch(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonBranch(legalPersonId);
  }

  @Query(() => LegalPerson, {
    name: 'findLegalPersonOrganismParent',
  })
  async findLegalPersonOrganismParent(
    @Args('legalPersonId') legalPersonId: string,
  ) {
    return this.service.findLegalPersonOrganismParent(legalPersonId);
  }

  @Query(() => Boolean, { name: 'checkDirectChildNacionById' })
  async checkDirectChildNacionById(
    @Args('id', { type: () => String }) id: string,
  ) {
    return this.service.checkDirectChildNacionById(id);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonChildrens',
  })
  findLegalPersonChildrens(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonFullChildrens(ids);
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

  @Query(() => [LegalPersonEquipmentCountModel])
  async legalPersonsWithEquipmentCount(
    @Args('ids', { type: () => [String], nullable: true }) ids?: string[],
    @Args('includeChilds', { nullable: true }) includeChilds?: boolean,
  ) {
    const legalPersonIds: string[] = ids || [];
    return this.service.getLegalPersonsWithEquipmentCount(
      legalPersonIds,
      includeChilds,
    );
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

  //Retorna el hijo directo de Nacion desde la entidad dada.
  @Query(() => LegalPerson, { name: 'findDirectChildNacionFromBranch' })
  findDirectChildNacionFromBranch(
    @Args('id') id: string,
  ): Promise<LegalPerson> {
    return this.service.findDirectChildNacionFromBranch(id);
  }
}
