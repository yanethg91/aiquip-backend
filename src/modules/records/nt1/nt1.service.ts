import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Nt1 } from './nt1.entity';

@Injectable()
export class Nt1Service extends PaginatedCrudService<Nt1> {
  constructor(@InjectRepository(Nt1) repo: Repository<Nt1>) {
    super(repo, 'nt1');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
