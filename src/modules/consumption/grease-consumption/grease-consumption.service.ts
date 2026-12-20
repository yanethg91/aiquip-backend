import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { GreaseConsumption } from './grease-consumption.entity';

@Injectable()
export class GreaseConsumptionService extends PaginatedCrudService<GreaseConsumption> {
  constructor(@InjectRepository(GreaseConsumption) repo: Repository<GreaseConsumption>) {
    super(repo, 'greaseConsumption');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
