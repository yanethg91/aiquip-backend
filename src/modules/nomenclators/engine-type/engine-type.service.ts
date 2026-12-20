import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { EngineType } from './engine-type.entity';

@Injectable()
export class EngineTypeService extends PaginatedCrudService<EngineType> {
  constructor(@InjectRepository(EngineType) repo: Repository<EngineType>) {
    super(repo, 'engineType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
