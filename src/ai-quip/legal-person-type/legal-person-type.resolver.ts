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

@Resolver(() => LegalPersonType)
export class LegalPersonTypeResolver {
  constructor(
    private readonly service: LegalPersonTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonTypePaginationDtoOut)
  async getLegalPersonType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<LegalPersonTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => LegalPersonTypeDto)
  async createLegalPersonType(
    @Args('createLegalPersonType')
    legalPersonTypeInput: CreateLegalPersonTypeInput,
  ): Promise<LegalPersonTypeDto> {
    return await this.service.createLegalPersonType(legalPersonTypeInput);
  }

  @Mutation(() => LegalPersonType)
  async updateLegalPersonType(
    @Args('updateLegalPersonType')
    legalPersonTypeInput: UpdateLegalPersonTypeInput,
  ): Promise<LegalPersonTypeDto> {
    return await this.service.updateLegalPersonType(legalPersonTypeInput);
  }

  @Mutation(() => Boolean)
  async removeLegalPersonType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
