import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvDecommissioningDocumentDto } from './dto/inv-decommissioning-document.dto';
import { CreateInvDecommissioningDocumentInput } from './dto/create-inv-decommissioning-document.input';
import { UpdateInvDecommissioningDocumentInput } from './dto/update-inv-decommissioning-document.input';
import { PaginationInvDecommissioningDocumentDto } from './dto/pagination-inv-decommissioning-document.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvDecommissioningDocumentDtoPaginateOutDto } from './dto/invdecommissioningdocumentdto-paginate-out.dto';

@Resolver(() => InvDecommissioningDocumentDto)
@UseGuards(PermissionsGuard)
export class InvDecommissioningDocumentResolver {
  constructor(private readonly service: InvDecommissioningDocumentService) {}

  @Mutation(() => InvDecommissioningDocumentDto)
  async createInvDecommissioningDocument(
    @Args('input') input: CreateInvDecommissioningDocumentInput,
  ): Promise<InvDecommissioningDocumentDto> {
    return this.service.create(input);
  }

  @Query(() => InvDecommissioningDocumentDtoPaginateOutDto)
  async invDecommissioningDocumentRecords(
    @Args('args', { nullable: true })
    args: PaginationInvDecommissioningDocumentDto,
  ): Promise<InvDecommissioningDocumentDtoPaginateOutDto> {
    return this.service.findAll(
      args || new PaginationInvDecommissioningDocumentDto(),
    );
  }

  @Query(() => InvDecommissioningDocumentDto, { nullable: true })
  async invDecommissioningDocumentRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvDecommissioningDocumentDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvDecommissioningDocumentDto])
  async invDecommissioningDocumentByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvDecommissioningDocumentDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvDecommissioningDocumentDto)
  async updateInvDecommissioningDocument(
    @Args('input') input: UpdateInvDecommissioningDocumentInput,
  ): Promise<InvDecommissioningDocumentDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvDecommissioningDocument(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
