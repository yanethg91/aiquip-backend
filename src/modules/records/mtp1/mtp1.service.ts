import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp1 } from './mtp1.entity';

@Injectable()
export class Mtp1Service extends PaginatedCrudService<Mtp1> {
  constructor(@InjectRepository(Mtp1) repo: Repository<Mtp1>) {
    super(repo, 'mtp1');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
