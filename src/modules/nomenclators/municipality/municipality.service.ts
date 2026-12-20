import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Municipality } from './municipality.entity';

@Injectable()
export class MunicipalityService extends PaginatedCrudService<Municipality> {
  constructor(@InjectRepository(Municipality) repo: Repository<Municipality>) {
    super(repo, 'municipality');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
