import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';
import { CreateLegalPersonRegistryInput } from './dto/create-legal-person-registry.input';
import { UpdateLegalPersonRegistryInput } from './dto/update-legal-person-registry.input';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { LegalPersonRegistryPaginationDtoOut } from './dto/pagination-legal-person-registry.dto';
import { LegalPersonRegistryDto } from './dto/legal-person-registry.dto';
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

  @Mutation(() => LegalPersonRegistryDto)
  async createLegalPersonRegistry(
    @Args('createLegalPersonRegistry')
    legalPersonRegistryInput: CreateLegalPersonRegistryInput,
  ): Promise<LegalPersonRegistryDto> {
    return await this.service.createLegalPersonRegistry(
      legalPersonRegistryInput,
    );
  }

  @Mutation(() => LegalPersonRegistry)
  async updateLegalPersonRegistry(
    @Args('updateLegalPersonRegistry')
    legalPersonRegistryInput: UpdateLegalPersonRegistryInput,
  ): Promise<LegalPersonRegistryDto> {
    return await this.service.updateLegalPersonRegistry(
      legalPersonRegistryInput,
    );
  }

  @Mutation(() => Boolean)
  async removeLegalPersonRegistry(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
