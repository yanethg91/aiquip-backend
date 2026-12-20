import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TaxType } from './tax-type.entity';

@Injectable()
export class TaxTypeService extends PaginatedCrudService<TaxType> {
  constructor(@InjectRepository(TaxType) repo: Repository<TaxType>) {
    super(repo, 'taxType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
