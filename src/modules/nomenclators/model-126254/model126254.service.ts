import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Model126254 } from './model126254.entity';

@Injectable()
export class Model126254Service extends PaginatedCrudService<Model126254> {
  constructor(@InjectRepository(Model126254) repo: Repository<Model126254>) {
    super(repo, 'model126254');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
