import { Args, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonRegistryPaginationDtoOut } from './dto/pagination-legal-person-registry.dto';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => LegalPersonRegistry)
export class LegalPersonRegistryResolver {
  constructor(
    private readonly service: LegalPersonRegistryService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => LegalPersonRegistryPaginationDtoOut)
  async getLegalPersonRegistry(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<LegalPersonRegistryPaginationDtoOut> {
    console.log('AQUIIIII');
    return await this.service.findAllPagination(pagination);
  }
}
