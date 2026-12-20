import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { SalaryScale } from './salary-scale.entity';

@Injectable()
export class SalaryScaleService extends PaginatedCrudService<SalaryScale> {
  constructor(@InjectRepository(SalaryScale) repo: Repository<SalaryScale>) {
    super(repo, 'salaryScale');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
