import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp42 } from './mtp42.entity';

@Injectable()
export class Mtp42Service extends PaginatedCrudService<Mtp42> {
  constructor(@InjectRepository(Mtp42) repo: Repository<Mtp42>) {
    super(repo, 'mtp42');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
