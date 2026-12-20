import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp5 } from './mtp5.entity';

@Injectable()
export class Mtp5Service extends PaginatedCrudService<Mtp5> {
  constructor(@InjectRepository(Mtp5) repo: Repository<Mtp5>) {
    super(repo, 'mtp5');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
