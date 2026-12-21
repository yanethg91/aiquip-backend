import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvDecommissioningRequestDto } from './dto/inv-decommissioning-request.dto';
import { CreateInvDecommissioningRequestInput } from './dto/create-inv-decommissioning-request.input';
import { UpdateInvDecommissioningRequestInput } from './dto/update-inv-decommissioning-request.input';
import { PaginationInvDecommissioningRequestDto } from './dto/pagination-inv-decommissioning-request.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvDecommissioningRequestDtoPaginateOutDto } from './dto/invdecommissioningrequestdto-paginate-out.dto';

@Resolver(() => InvDecommissioningRequestDto)
@UseGuards(PermissionsGuard)
export class InvDecommissioningRequestResolver {
  constructor(private readonly service: InvDecommissioningRequestService) {}

  @Mutation(() => InvDecommissioningRequestDto)
  async createInvDecommissioningRequest(
    @Args('input') input: CreateInvDecommissioningRequestInput,
  ): Promise<InvDecommissioningRequestDto> {
    return this.service.create(input);
  }

  @Query(() => InvDecommissioningRequestDtoPaginateOutDto)
  async invDecommissioningRequestRecords(
    @Args('args', { nullable: true })
    args: PaginationInvDecommissioningRequestDto,
  ): Promise<InvDecommissioningRequestDtoPaginateOutDto> {
    return this.service.findAll(
      args || new PaginationInvDecommissioningRequestDto(),
    );
  }

  @Query(() => InvDecommissioningRequestDto, { nullable: true })
  async invDecommissioningRequestRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvDecommissioningRequestDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvDecommissioningRequestDto])
  async invDecommissioningRequestByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvDecommissioningRequestDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvDecommissioningRequestDto)
  async updateInvDecommissioningRequest(
    @Args('input') input: UpdateInvDecommissioningRequestInput,
  ): Promise<InvDecommissioningRequestDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvDecommissioningRequest(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
