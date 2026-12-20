import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvDecommissioningDocument } from './inv-decommissioning-document.entity';

@Injectable()
export class InvDecommissioningDocumentService extends PaginatedCrudService<InvDecommissioningDocument> {
  constructor(@InjectRepository(InvDecommissioningDocument) repo: Repository<InvDecommissioningDocument>) {
    super(repo, 'invDecommissioningDocument');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
