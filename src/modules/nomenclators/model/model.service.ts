import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Model } from './model.entity';

@Injectable()
export class ModelService extends PaginatedCrudService<Model> {
  constructor(@InjectRepository(Model) repo: Repository<Model>) {
    super(repo, 'model');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
