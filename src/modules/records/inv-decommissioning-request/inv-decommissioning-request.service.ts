import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvDecommissioningRequest } from './inv-decommissioning-request.entity';

@Injectable()
export class InvDecommissioningRequestService extends PaginatedCrudService<InvDecommissioningRequest> {
  constructor(@InjectRepository(InvDecommissioningRequest) repo: Repository<InvDecommissioningRequest>) {
    super(repo, 'invDecommissioningRequest');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
