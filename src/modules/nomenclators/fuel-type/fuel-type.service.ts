import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { FuelType } from './fuel-type.entity';

@Injectable()
export class FuelTypeService extends PaginatedCrudService<FuelType> {
  constructor(@InjectRepository(FuelType) repo: Repository<FuelType>) {
    super(repo, 'fuelType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
