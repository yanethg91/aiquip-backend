import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvOperatorAssignmentDto } from './dto/inv-operator-assignment.dto';
import { CreateInvOperatorAssignmentInput } from './dto/create-inv-operator-assignment.input';
import { UpdateInvOperatorAssignmentInput } from './dto/update-inv-operator-assignment.input';
import { PaginationInvOperatorAssignmentDto } from './dto/pagination-inv-operator-assignment.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvOperatorAssignmentDtoPaginateOutDto } from './dto/invoperatorassignmentdto-paginate-out.dto';

@Resolver(() => InvOperatorAssignmentDto)
@UseGuards(PermissionsGuard)
export class InvOperatorAssignmentResolver {
  constructor(private readonly service: InvOperatorAssignmentService) {}

  @Mutation(() => InvOperatorAssignmentDto)
  async createInvOperatorAssignment(
    @Args('input') input: CreateInvOperatorAssignmentInput,
  ): Promise<InvOperatorAssignmentDto> {
    return this.service.create(input);
  }

  @Query(() => InvOperatorAssignmentDtoPaginateOutDto)
  async invOperatorAssignmentRecords(
    @Args('args', { nullable: true }) args: PaginationInvOperatorAssignmentDto,
  ): Promise<InvOperatorAssignmentDtoPaginateOutDto> {
    return this.service.findAll(
      args || new PaginationInvOperatorAssignmentDto(),
    );
  }

  @Query(() => InvOperatorAssignmentDto, { nullable: true })
  async invOperatorAssignmentRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvOperatorAssignmentDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvOperatorAssignmentDto])
  async invOperatorAssignmentByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvOperatorAssignmentDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvOperatorAssignmentDto)
  async updateInvOperatorAssignment(
    @Args('input') input: UpdateInvOperatorAssignmentInput,
  ): Promise<InvOperatorAssignmentDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvOperatorAssignment(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
