import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Form126241 } from './form126241.entity';

@Injectable()
export class Form126241Service extends PaginatedCrudService<Form126241> {
  constructor(@InjectRepository(Form126241) repo: Repository<Form126241>) {
    super(repo, 'form126241');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
