import { InjectMapper } from '@automapper/nestjs';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { RequestsForTransfersDowngradesPaginationDto } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { RequestsForTransfersDowngradesDto } from './dto/requests-for-transfers-downgrades.dto';
import { CreateRequestsForTransfersDowngradesInput } from './dto/requests-for-transfers-downgrades-create.input';

@Resolver(() => RequestsForTransfersDowngradesDto)
export class RequestsForTransfersDowngradesResolver {
  constructor(
    private readonly service: RequestsForTransfersDowngradesService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  //FindAll
  @Query(() => RequestsForTransfersDowngradesPaginationDto)
  async getRequestsForTransfersDowngrades(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<RequestsForTransfersDowngradesPaginationDto> {
    return await this.service.findAllPagination(pagination);
  }

  //Create
  @Mutation(() => RequestsForTransfersDowngradesDto)
  async createRequestsForTransfersDowngrades(
    @Args('createRequestsForTransfersDowngradesInput')
    createRequestsForTransfersDowngradesInput: CreateRequestsForTransfersDowngradesInput,
  ): Promise<RequestsForTransfersDowngradesDto> {
    return await this.service.createRequestsForTransfersDowngrades(
      this.mapper.map(
        createRequestsForTransfersDowngradesInput,
        RequestsForTransfersDowngrades,
      ),
    );
  }

  //Remove
  @Mutation(() => Boolean)
  async removeRequestsForTransfersDowngrades(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.removeRequestsForTransfersDowngrades(input);
  }
}
