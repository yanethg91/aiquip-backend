import { Args, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonType } from './entities/legal-person-type.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonTypePaginationDtoOut } from './dto/pagination-legal-person-type.dto';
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
}
