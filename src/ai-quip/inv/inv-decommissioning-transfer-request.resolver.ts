import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvDecommissioningTransferRequestDto } from './dto/inv-decommissioning-transfer-request.dto';
import { CreateInvDecommissioningTransferRequestInput } from './dto/create-inv-decommissioning-transfer-request.input';
import { UpdateInvDecommissioningTransferRequestInput } from './dto/update-inv-decommissioning-transfer-request.input';
import { PaginationInvDecommissioningTransferRequestDto } from './dto/pagination-inv-decommissioning-transfer-request.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvDecommissioningTransferRequestDtoPaginateOutDto } from './dto/invdecommissioningtransferrequestdto-paginate-out.dto';

@Resolver(() => InvDecommissioningTransferRequestDto)
@UseGuards(PermissionsGuard)
export class InvDecommissioningTransferRequestResolver {
  constructor(
    private readonly service: InvDecommissioningTransferRequestService,
  ) {}

  @Mutation(() => InvDecommissioningTransferRequestDto)
  async createInvDecommissioningTransferRequest(
    @Args('input') input: CreateInvDecommissioningTransferRequestInput,
  ): Promise<InvDecommissioningTransferRequestDto> {
    return this.service.create(input);
  }

  @Query(() => InvDecommissioningTransferRequestDtoPaginateOutDto)
  async invDecommissioningTransferRequestRecords(
    @Args('args', { nullable: true })
    args: PaginationInvDecommissioningTransferRequestDto,
  ): Promise<InvDecommissioningTransferRequestDtoPaginateOutDto> {
    return this.service.findAll(
      args || new PaginationInvDecommissioningTransferRequestDto(),
    );
  }

  @Query(() => InvDecommissioningTransferRequestDto, { nullable: true })
  async invDecommissioningTransferRequestRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvDecommissioningTransferRequestDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvDecommissioningTransferRequestDto])
  async invDecommissioningTransferRequestByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvDecommissioningTransferRequestDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvDecommissioningTransferRequestDto)
  async updateInvDecommissioningTransferRequest(
    @Args('input') input: UpdateInvDecommissioningTransferRequestInput,
  ): Promise<InvDecommissioningTransferRequestDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvDecommissioningTransferRequest(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
