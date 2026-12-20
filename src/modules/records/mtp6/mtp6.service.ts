import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp6 } from './mtp6.entity';

@Injectable()
export class Mtp6Service extends PaginatedCrudService<Mtp6> {
  constructor(@InjectRepository(Mtp6) repo: Repository<Mtp6>) {
    super(repo, 'mtp6');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
