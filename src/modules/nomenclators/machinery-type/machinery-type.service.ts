import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { MachineryType } from './machinery-type.entity';

@Injectable()
export class MachineryTypeService extends PaginatedCrudService<MachineryType> {
  constructor(@InjectRepository(MachineryType) repo: Repository<MachineryType>) {
    super(repo, 'machineryType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
