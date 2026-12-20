import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { SalaryGroup } from './salary-group.entity';

@Injectable()
export class SalaryGroupService extends PaginatedCrudService<SalaryGroup> {
  constructor(@InjectRepository(SalaryGroup) repo: Repository<SalaryGroup>) {
    super(repo, 'salaryGroup');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
