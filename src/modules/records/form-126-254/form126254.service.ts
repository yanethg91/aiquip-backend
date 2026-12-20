import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Form126254 } from './form126254.entity';

@Injectable()
export class Form126254Service extends PaginatedCrudService<Form126254> {
  constructor(@InjectRepository(Form126254) repo: Repository<Form126254>) {
    super(repo, 'form126254');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
