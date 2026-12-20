import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../common/dto/paginate.dto';
import { Uom } from './uom.entity';

@Injectable()
export class UomService extends PaginatedCrudService<Uom> {
  constructor(@InjectRepository(Uom) repo: Repository<Uom>) {
    super(repo, 'uom');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
