import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp13 } from './mtp13.entity';

@Injectable()
export class Mtp13Service extends PaginatedCrudService<Mtp13> {
  constructor(@InjectRepository(Mtp13) repo: Repository<Mtp13>) {
    super(repo, 'mtp13');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
