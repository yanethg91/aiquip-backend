import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonService } from './legal-person.service';
import { LegalPerson } from './entities/legal-person.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => LegalPerson)
export class LegalPersonResolver {
  constructor(
    private readonly service: LegalPersonService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonPaginationDtoOut)
  async getLegalPerson(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<LegalPersonPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }
}
