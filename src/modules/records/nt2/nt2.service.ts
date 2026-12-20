import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Nt2 } from './nt2.entity';

@Injectable()
export class Nt2Service extends PaginatedCrudService<Nt2> {
  constructor(@InjectRepository(Nt2) repo: Repository<Nt2>) {
    super(repo, 'nt2');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
