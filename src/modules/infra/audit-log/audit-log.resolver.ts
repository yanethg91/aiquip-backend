import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AuditLog } from './audit-log.entity';
import { AuditLogService } from './audit-log.service';
import { CreateAuditLogInput, UpdateAuditLogInput } from './audit-log.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('AuditLogPage')
export class AuditLogPage {
  @Field(() => Int)
  count: number;

  @Field(() => [AuditLog], { nullable: 'items' })
  items: AuditLog[];
}

@Resolver(() => AuditLog)
export class AuditLogResolver {
  constructor(private readonly service: AuditLogService) {}


  @Query(() => AuditLogPage, { name: 'auditLogs' })
  async auditLogs(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => AuditLog, { name: 'createAuditLog' })
  async createAuditLog(@Args('createAuditLog') input: CreateAuditLogInput) {
    return this.service.create(input);
  }

  @Mutation(() => AuditLog, { name: 'updateAuditLog' })
  async updateAuditLog(@Args('updateAuditLog') input: UpdateAuditLogInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteAuditLog' })
  async deleteAuditLog(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
