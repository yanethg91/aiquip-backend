import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesDto } from './dto/requests-for-technical-downgrades.dto';
import { RequestsForTechnicalDowngradesService } from './requests-for-technical-downgrades.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { RequestsForTechnicalDowngradesPaginationDtoOut } from './dto/requests-for-technical-downgrades-pagination.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { CreateRequestsForTechnicalDowngradesInput } from './dto/requests-for-technical-downgrades-create-input';
import { RequestsForTechnicalDowngrades } from './entities/requests-for-technical-downgrades.entity';
import { ApproveRequestForTechnicalDowngradesInput } from './dto/approve-request-for-technical-downgrades.input';
import { DenyRequestForTechnicalDowngradesInput } from './dto/deny-request-for-technical-downgrades.input';

@Resolver(() => RequestsForTechnicalDowngradesDto)
export class RequestsForTechnicalDowngradesResolver {
  constructor(
    private readonly service: RequestsForTechnicalDowngradesService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  //FindAll
  @Query(() => RequestsForTechnicalDowngradesPaginationDtoOut)
  async getRequestsForTechnicalDowngrades(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<RequestsForTechnicalDowngradesPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //Create
  @Mutation(() => RequestsForTechnicalDowngradesDto)
  async createRequestForTechnicalDowngrade(
    @Args('createRequestForTechnicalDowngradeInput')
    createRequestForTechnicalDowngradeInput: CreateRequestsForTechnicalDowngradesInput,
  ): Promise<RequestsForTechnicalDowngradesDto> {
    return this.mapper.map(
      await this.service.createRequestForTechnicalDowngrade(
        createRequestForTechnicalDowngradeInput,
      ),
      RequestsForTechnicalDowngrades,
      RequestsForTechnicalDowngradesDto,
    );
  }

  //Remove
  @Mutation(() => Boolean)
  async removeRequestsForTechnicalDowngrades(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.removeRequestsForTechnicalDowngrades(input);
  }

  @Mutation(() => Boolean, { name: 'approveRequestForTechnicalDowngrades' })
  async approveRequestForTechnicalDowngrades(
    @Args('requestForTechnicalDowngrades', {
      type: () => ApproveRequestForTechnicalDowngradesInput,
    })
    requestForTechnicalDowngrades: ApproveRequestForTechnicalDowngradesInput,
  ) {
    return this.service.approveTechnicalDowngrades(
      requestForTechnicalDowngrades,
    );
  }

  @Mutation(() => Boolean, { name: 'denyRequestForTechnicalDowngrades' })
  async denyRequestForTechnicalDowngrades(
    @Args('requestForTechnicalDowngrades', {
      type: () => DenyRequestForTechnicalDowngradesInput,
    })
    requestForTechnicalDowngrades: ApproveRequestForTechnicalDowngradesInput,
  ) {
    return this.service.denyTechnicalDowngrades(requestForTechnicalDowngrades);
  }
}
