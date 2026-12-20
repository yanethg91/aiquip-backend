import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvOperatorAssignment } from './inv-operator-assignment.entity';

@Injectable()
export class InvOperatorAssignmentService extends PaginatedCrudService<InvOperatorAssignment> {
  constructor(@InjectRepository(InvOperatorAssignment) repo: Repository<InvOperatorAssignment>) {
    super(repo, 'invOperatorAssignment');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
