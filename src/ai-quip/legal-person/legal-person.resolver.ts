/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonService } from './legal-person.service';
import { LegalPerson } from './entities/legal-person.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { LegalPersonEquipmentCountModel } from './model/legal-person-equipment-count.model';
import { LegalPersonPaginationRequestsDto } from './dto/legal-person-pagination-requests.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => LegalPerson)
export class LegalPersonResolver {
  constructor(
    private readonly service: LegalPersonService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonPaginationDtoOut, {
    name: 'findAllPaginationLegalPerson',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_list')
  async getAllLegalPersons(
    @Args('paginationDto')
    paginationDto: PaginateDTO,
  ) {
    return this.service.findAll(paginationDto);
  }

  @Query(() => LegalPersonPaginationDtoOut, { name: 'findAllExceptNation' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_except_nation')
  async findAllExceptNation(@Args('paginationDto') paginationDto: PaginateDTO) {
    return this.service.findAllExceptNation(paginationDto);
  }

  @Query(() => LegalPersonPaginationRequestsDto, {
    name: 'findAllPaginateLPBranchRequestsTransferTechnicalDowngrades',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_transfer_technical_downgrades')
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

  @Query(() => LegalPersonPaginationRequestsDto, {
    name: 'findAllTransferDischargeRequests',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_transfer_technical_downgrades')
  async findAllTransferDischargeRequests(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('requestType') requestType: string,
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
    @Args('includeChildren') includeChildren?: boolean,
  ): Promise<LegalPersonPaginationRequestsDto> {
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
      requestType,
      pagination,
    );
  }

  @Query(() => LegalPerson, { name: 'findOneLegalPersonById', nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_one')
  async findOneById(@Args('id') id: string): Promise<LegalPerson | null> {
    return this.service.findOneById(id);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonParent',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_branch')
  findLegalPersonBranch(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonBranch(legalPersonId);
  }

  @Query(() => LegalPerson, {
    name: 'findLegalPersonOrganismParent',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_parent')
  async findLegalPersonOrganismParent(
    @Args('legalPersonId') legalPersonId: string,
  ) {
    return this.service.findLegalPersonOrganismParent(legalPersonId);
  }

  @Query(() => Boolean, { name: 'checkDirectChildNacionById' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_list')
  async checkDirectChildNacionById(
    @Args('id', { type: () => String }) id: string,
  ) {
    return this.service.checkDirectChildNacionById(id);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonChildrens',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_full_childrens')
  findLegalPersonChildrens(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonFullChildrens(ids);
  }

  @Query(() => LegalPerson, {
    name: 'findLegalPersonForSync',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_one')
  findLegalPersonForSync(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson> {
    return this.service.findLegalPersonForSync(legalPersonId);
  }

  @Query(() => [LegalPerson], {
    name: 'findLegalPersonInmediateChilds',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_childrens')
  findLegalPersonInmediateChilds(
    @Args('legalPersonId') legalPersonId: string,
  ): Promise<LegalPerson[]> {
    return this.service.findLegalPersonInmediateChilds(legalPersonId);
  }

  //Get many legal people names by ids
  @Query(() => String)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_list')
  async getManyLegalPeopleNames(
    @Args('ids', { type: () => [String] }) ids: string[],
  ): Promise<string> {
    const names = await this.service.findManyLegalPeopleNamesByIds(ids);
    return names;
  }

  @Query(() => [LegalPersonEquipmentCountModel])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_list')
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
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_delete')
  async removeLegalPerson(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }

  //Retorna el hijo directo de Nacion desde la entidad dada.
  @Query(() => LegalPerson, { name: 'findDirectChildNacionFromBranch' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_nation_childrens')
  findDirectChildNacionFromBranch(
    @Args('id') id: string,
  ): Promise<LegalPerson> {
    return this.service.findDirectChildNacionFromBranch(id);
  }
}
