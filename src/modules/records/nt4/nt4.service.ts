import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Nt4 } from './nt4.entity';

@Injectable()
export class Nt4Service extends PaginatedCrudService<Nt4> {
  constructor(@InjectRepository(Nt4) repo: Repository<Nt4>) {
    super(repo, 'nt4');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
