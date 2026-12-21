import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuditLogDto } from './dto/audit-log.dto';
import { CreateAuditLogInput } from './dto/create-audit-log.input';
import { UpdateAuditLogInput } from './dto/update-audit-log.input';
import { PaginationAuditLogDto } from './dto/pagination-audit-log.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { AuditLogService } from './audit-log.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { AuditLogDtoPaginateOutDto } from './dto/auditlogdto-paginate-out.dto';

@Resolver(() => AuditLogDto)
@UseGuards(PermissionsGuard)
export class AuditLogResolver {
  constructor(private readonly service: AuditLogService) {}

  @Mutation(() => AuditLogDto)
  async createAuditLog(
    @Args('input') input: CreateAuditLogInput,
  ): Promise<AuditLogDto> {
    return this.service.create(input);
  }

  @Query(() => AuditLogDtoPaginateOutDto)
  async auditLogs(
    @Args('args', { nullable: true }) args: PaginationAuditLogDto,
  ): Promise<AuditLogDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationAuditLogDto());
  }

  @Query(() => AuditLogDto, { nullable: true })
  async auditLog(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<AuditLogDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [AuditLogDto])
  async auditLogsByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<AuditLogDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => AuditLogDto)
  async updateAuditLog(
    @Args('input') input: UpdateAuditLogInput,
  ): Promise<AuditLogDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteAuditLog(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
