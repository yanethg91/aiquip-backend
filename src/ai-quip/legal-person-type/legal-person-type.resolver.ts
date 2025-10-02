import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonType } from './entities/legal-person-type.entity';
import { CreateLegalPersonTypeInput } from './dto/create-legal-person-type.input';
import { UpdateLegalPersonTypeInput } from './dto/update-legal-person-type.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonTypePaginationDtoOut } from './dto/pagination-legal-person-type.dto';
import { LegalPersonTypeDto } from './dto/legal-person-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => LegalPersonType)
export class LegalPersonTypeResolver {
  constructor(
    private readonly service: LegalPersonTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_type_list')
  async getLegalPersonType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<LegalPersonTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => LegalPersonTypeDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_type_create')
  async createLegalPersonType(
    @Args('createLegalPersonType')
    legalPersonTypeInput: CreateLegalPersonTypeInput,
  ): Promise<LegalPersonTypeDto> {
    return await this.service.createLegalPersonType(legalPersonTypeInput);
  }

  @Mutation(() => LegalPersonType)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_type_update')
  async updateLegalPersonType(
    @Args('updateLegalPersonType')
    legalPersonTypeInput: UpdateLegalPersonTypeInput,
  ): Promise<LegalPersonTypeDto> {
    return await this.service.updateLegalPersonType(legalPersonTypeInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('legal_person_type_delete')
  async removeLegalPersonType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
