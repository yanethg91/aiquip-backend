import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { FuelConsumption } from './fuel-consumption.entity';

@Injectable()
export class FuelConsumptionService extends PaginatedCrudService<FuelConsumption> {
  constructor(@InjectRepository(FuelConsumption) repo: Repository<FuelConsumption>) {
    super(repo, 'fuelConsumption');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
