import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { AuditLog } from './audit-log.entity';

@Injectable()
export class AuditLogService extends PaginatedCrudService<AuditLog> {
  constructor(@InjectRepository(AuditLog) repo: Repository<AuditLog>) {
    super(repo, 'auditLog');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
