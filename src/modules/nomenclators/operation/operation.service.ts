import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Operation } from './operation.entity';

@Injectable()
export class OperationService extends PaginatedCrudService<Operation> {
  constructor(@InjectRepository(Operation) repo: Repository<Operation>) {
    super(repo, 'operation');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
