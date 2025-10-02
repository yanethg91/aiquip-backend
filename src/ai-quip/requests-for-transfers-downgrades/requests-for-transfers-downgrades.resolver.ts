/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { InjectMapper } from '@automapper/nestjs';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { Mapper } from '@automapper/core';
import { PaginateDTO } from '@ai-package/nest-common';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { RequestsForTransfersDowngradesDto } from './dto/requests-for-transfers-downgrades.dto';
import { CreateRequestsForTransfersDowngradesInput } from './dto/requests-for-transfers-downgrades-create.input';
import { RequestsForTransfersDowngradesPaginationDtoOut } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { ApproveRequestForTransfersDowngradesInput } from './dto/approve-request-for-transfers-downgrades.input';
import { DenyRequestForTransfersDowngradesInput } from './dto/deny-request-for-transfers-downgrades.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => RequestsForTransfersDowngradesDto)
export class RequestsForTransfersDowngradesResolver {
  constructor(
    private readonly service: RequestsForTransfersDowngradesService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  //FindAll
  @Query(() => RequestsForTransfersDowngradesPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_list')
  async getRequestsForTransfersDowngrades(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<RequestsForTransfersDowngradesPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //FindeOne
  @Query(() => RequestsForTransfersDowngradesDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_list')
  async getRequestForTransferDowngradeById(
    @Args('id', { type: () => String }) id: string,
  ): Promise<RequestsForTransfersDowngradesDto> {
    const request = await this.service.findOneById(id);
    return this.mapper.map(
      request,
      RequestsForTransfersDowngrades,
      RequestsForTransfersDowngradesDto,
    );
  }

  @Query(() => RequestsForTransfersDowngrades, {
    name: 'findRequestForDowngradeStateById',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_by_state')
  async findRequestForDowngradeStateById(
    @Args('id', { type: () => String }) id: string,
  ) {
    const request = await this.service.findOneById(id);
    return this.mapper.map(
      request,
      RequestsForTransfersDowngrades,
      RequestsForTransfersDowngradesDto,
    );
  }

  @Query(() => TechLowType, { name: 'findOneByTechLowName' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_by_tech_low_name')
  async findOneByTechLowName(
    @Args('name', { type: () => String }) name: string,
  ) {
    return await this.service.findOneByTechLowName(name);
  }

  //Create
  @Mutation(() => RequestsForTransfersDowngradesDto, {
    name: 'createRequestForTransferDowngrade',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_create')
  createRequestForTransferDowngrade(
    @Args('createRequestForTransferDowngradeInput')
    createRequestForTransferDowngradeInput: CreateRequestsForTransfersDowngradesInput,
  ): Promise<RequestsForTransfersDowngradesDto> {
    // return this.mapper.map(
    //   await this.service.createRequestForTransferDowngrade(
    //     createRequestForTransferDowngradeInput,
    //   ),
    //   RequestsForTransfersDowngrades,
    //   RequestsForTransfersDowngradesDto,
    // );

    return this.service.createRequestForTransferDowngrade(
      createRequestForTransferDowngradeInput,
    );
  }

  @Mutation(() => Boolean, {
    name: 'approveTransfersRequestForTransfersDowngrades',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_approve')
  async approveTransfersRequestForTransfersDowngrades(
    @Args('requestForTransfersDowngrades', {
      type: () => ApproveRequestForTransfersDowngradesInput,
    })
    requestForTransfersDowngrades: ApproveRequestForTransfersDowngradesInput,
  ) {
    return this.service.approveTransfers(requestForTransfersDowngrades);
  }

  @Mutation(() => Boolean, { name: 'denyRequestForTransferDowngrades' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_deny')
  async denyRequestForTransferDowngrades(
    @Args('requestForTransfersDowngrades', {
      type: () => DenyRequestForTransfersDowngradesInput,
    })
    requestForTransfersDowngrades: ApproveRequestForTransfersDowngradesInput,
  ) {
    return this.service.denyTransfers(requestForTransfersDowngrades);
  }

  //Remove
  @Mutation(() => Boolean, { name: 'removeRequestsForTransfersDowngrades' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('request_for_transfer_downgrade_delete')
  async removeRequestsForTransfersDowngrades(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    return await this.service.removeRequestsForTransfersDowngrades(input);
  }
}
