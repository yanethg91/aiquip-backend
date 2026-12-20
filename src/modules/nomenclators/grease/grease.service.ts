import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Grease } from './grease.entity';

@Injectable()
export class GreaseService extends PaginatedCrudService<Grease> {
  constructor(@InjectRepository(Grease) repo: Repository<Grease>) {
    super(repo, 'grease');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
