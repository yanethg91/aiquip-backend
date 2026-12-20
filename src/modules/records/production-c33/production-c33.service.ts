import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { ProductionC33 } from './production-c33.entity';

@Injectable()
export class ProductionC33Service extends PaginatedCrudService<ProductionC33> {
  constructor(@InjectRepository(ProductionC33) repo: Repository<ProductionC33>) {
    super(repo, 'productionC33');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
