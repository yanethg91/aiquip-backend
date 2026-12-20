import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { RepairCoeff } from './repair-coeff.entity';

@Injectable()
export class RepairCoeffService extends PaginatedCrudService<RepairCoeff> {
  constructor(@InjectRepository(RepairCoeff) repo: Repository<RepairCoeff>) {
    super(repo, 'repairCoeff');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
