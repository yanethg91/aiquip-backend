import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { GreaseType } from './grease-type.entity';

@Injectable()
export class GreaseTypeService extends PaginatedCrudService<GreaseType> {
  constructor(@InjectRepository(GreaseType) repo: Repository<GreaseType>) {
    super(repo, 'greaseType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
