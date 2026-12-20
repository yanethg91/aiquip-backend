import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.entity';

@Injectable()
export class InvDecommissioningTransferRequestService extends PaginatedCrudService<InvDecommissioningTransferRequest> {
  constructor(@InjectRepository(InvDecommissioningTransferRequest) repo: Repository<InvDecommissioningTransferRequest>) {
    super(repo, 'invDecommissioningTransferRequest');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
