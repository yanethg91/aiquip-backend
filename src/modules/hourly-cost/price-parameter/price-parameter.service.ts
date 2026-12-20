import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { PriceParameter } from './price-parameter.entity';

@Injectable()
export class PriceParameterService extends PaginatedCrudService<PriceParameter> {
  constructor(@InjectRepository(PriceParameter) repo: Repository<PriceParameter>) {
    super(repo, 'priceParameter');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
