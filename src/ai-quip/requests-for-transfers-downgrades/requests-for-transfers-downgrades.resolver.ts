import { InjectMapper } from '@automapper/nestjs';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { RequestsForTransfersDowngradesPaginationDto } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { RequestsForTransfersDowngradesDto } from './dto/requests-for-transfers-downgrades.dto';
import { CreateRequestsForTransfersDowngradesDto } from './dto/requests-for-transfers-downgrades-create.dto';

@Resolver(() => RequestsForTransfersDowngrades)
export class RequestsForTransfersDowngradesResolver {
  constructor(
    private readonly service: RequestsForTransfersDowngradesService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => RequestsForTransfersDowngradesPaginationDto)
  async getRequestsForTransfersDowngrades(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<RequestsForTransfersDowngradesPaginationDto> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => RequestsForTransfersDowngradesDto)
  async createRequestsForTransfersDowngrades(
    @Args('requestsForTransfersDowngrades')
    createRequestsForTransfersDowngradesInput: CreateRequestsForTransfersDowngradesDto,
  ): Promise<RequestsForTransfersDowngradesDto> {
    return await this.service.createRequestsForTransfersDowngrades(
      this.mapper.map(
        createRequestsForTransfersDowngradesInput,
        CreateRequestsForTransfersDowngradesDto,
        RequestsForTransfersDowngrades,
      ),
    );
  }
}
