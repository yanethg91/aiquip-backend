import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp12 } from './mtp12.entity';

@Injectable()
export class Mtp12Service extends PaginatedCrudService<Mtp12> {
  constructor(@InjectRepository(Mtp12) repo: Repository<Mtp12>) {
    super(repo, 'mtp12');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
