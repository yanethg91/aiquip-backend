import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp9 } from './mtp9.entity';

@Injectable()
export class Mtp9Service extends PaginatedCrudService<Mtp9> {
  constructor(@InjectRepository(Mtp9) repo: Repository<Mtp9>) {
    super(repo, 'mtp9');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
