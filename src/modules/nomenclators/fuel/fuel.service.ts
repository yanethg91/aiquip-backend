import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Fuel } from './fuel.entity';

@Injectable()
export class FuelService extends PaginatedCrudService<Fuel> {
  constructor(@InjectRepository(Fuel) repo: Repository<Fuel>) {
    super(repo, 'fuel');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
