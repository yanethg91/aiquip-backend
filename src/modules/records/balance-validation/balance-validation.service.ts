import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceValidation } from './balance-validation.entity';

@Injectable()
export class BalanceValidationService extends PaginatedCrudService<BalanceValidation> {
  constructor(@InjectRepository(BalanceValidation) repo: Repository<BalanceValidation>) {
    super(repo, 'balanceValidation');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
