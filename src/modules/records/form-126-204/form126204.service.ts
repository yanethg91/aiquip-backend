import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Form126204 } from './form126204.entity';

@Injectable()
export class Form126204Service extends PaginatedCrudService<Form126204> {
  constructor(@InjectRepository(Form126204) repo: Repository<Form126204>) {
    super(repo, 'form126204');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
