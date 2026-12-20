import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvTransfer } from './inv-transfer.entity';

@Injectable()
export class InvTransferService extends PaginatedCrudService<InvTransfer> {
  constructor(@InjectRepository(InvTransfer) repo: Repository<InvTransfer>) {
    super(repo, 'invTransfer');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
