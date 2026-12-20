import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { OilType } from './oil-type.entity';

@Injectable()
export class OilTypeService extends PaginatedCrudService<OilType> {
  constructor(@InjectRepository(OilType) repo: Repository<OilType>) {
    super(repo, 'oilType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
