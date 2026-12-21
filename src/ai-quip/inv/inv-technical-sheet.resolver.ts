import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvTechnicalSheetDto } from './dto/inv-technical-sheet.dto';
import { CreateInvTechnicalSheetInput } from './dto/create-inv-technical-sheet.input';
import { UpdateInvTechnicalSheetInput } from './dto/update-inv-technical-sheet.input';
import { PaginationInvTechnicalSheetDto } from './dto/pagination-inv-technical-sheet.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvTechnicalSheetDtoPaginateOutDto } from './dto/invtechnicalsheetdto-paginate-out.dto';

@Resolver(() => InvTechnicalSheetDto)
@UseGuards(PermissionsGuard)
export class InvTechnicalSheetResolver {
  constructor(private readonly service: InvTechnicalSheetService) {}

  @Mutation(() => InvTechnicalSheetDto)
  async createInvTechnicalSheet(
    @Args('input') input: CreateInvTechnicalSheetInput,
  ): Promise<InvTechnicalSheetDto> {
    return this.service.create(input);
  }

  @Query(() => InvTechnicalSheetDtoPaginateOutDto)
  async invTechnicalSheetRecords(
    @Args('args', { nullable: true }) args: PaginationInvTechnicalSheetDto,
  ): Promise<InvTechnicalSheetDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvTechnicalSheetDto());
  }

  @Query(() => InvTechnicalSheetDto, { nullable: true })
  async invTechnicalSheetRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvTechnicalSheetDto | null> {
    return this.service.findById(id);
  }

  @Query(() => InvTechnicalSheetDto, { nullable: true })
  async invTechnicalSheetBySigla(
    @Args('sigla') sigla: string,
  ): Promise<InvTechnicalSheetDto | null> {
    try {
      return await this.service.findBySigla(sigla);
    } catch {
      return null;
    }
  }

  @Mutation(() => InvTechnicalSheetDto)
  async updateInvTechnicalSheet(
    @Args('input') input: UpdateInvTechnicalSheetInput,
  ): Promise<InvTechnicalSheetDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvTechnicalSheet(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
