import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Nt3 } from './nt3.entity';

@Injectable()
export class Nt3Service extends PaginatedCrudService<Nt3> {
  constructor(@InjectRepository(Nt3) repo: Repository<Nt3>) {
    super(repo, 'nt3');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
