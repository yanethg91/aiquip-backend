import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvTransferDto } from './dto/inv-transfer.dto';
import { CreateInvTransferInput } from './dto/create-inv-transfer.input';
import { UpdateInvTransferInput } from './dto/update-inv-transfer.input';
import { PaginationInvTransferDto } from './dto/pagination-inv-transfer.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvTransferService } from './inv-transfer.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvTransferDtoPaginateOutDto } from './dto/invtransferdto-paginate-out.dto';

@Resolver(() => InvTransferDto)
@UseGuards(PermissionsGuard)
export class InvTransferResolver {
  constructor(private readonly service: InvTransferService) {}

  @Mutation(() => InvTransferDto)
  async createInvTransfer(
    @Args('input') input: CreateInvTransferInput,
  ): Promise<InvTransferDto> {
    return this.service.create(input);
  }

  @Query(() => InvTransferDtoPaginateOutDto)
  async invTransferRecords(
    @Args('args', { nullable: true }) args: PaginationInvTransferDto,
  ): Promise<InvTransferDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvTransferDto());
  }

  @Query(() => InvTransferDto, { nullable: true })
  async invTransferRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvTransferDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvTransferDto])
  async invTransferByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvTransferDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvTransferDto)
  async updateInvTransfer(
    @Args('input') input: UpdateInvTransferInput,
  ): Promise<InvTransferDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvTransfer(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
