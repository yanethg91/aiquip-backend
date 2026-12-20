import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { WorkOrderC32A } from './work-order-c32-a.entity';

@Injectable()
export class WorkOrderC32AService extends PaginatedCrudService<WorkOrderC32A> {
  constructor(@InjectRepository(WorkOrderC32A) repo: Repository<WorkOrderC32A>) {
    super(repo, 'workOrderC32A');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
