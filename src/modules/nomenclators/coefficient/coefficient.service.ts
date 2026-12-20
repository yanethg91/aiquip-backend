import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Coefficient } from './coefficient.entity';

@Injectable()
export class CoefficientService extends PaginatedCrudService<Coefficient> {
  constructor(@InjectRepository(Coefficient) repo: Repository<Coefficient>) {
    super(repo, 'coefficient');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
