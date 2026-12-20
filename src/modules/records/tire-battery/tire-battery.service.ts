import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TireBattery } from './tire-battery.entity';

@Injectable()
export class TireBatteryService extends PaginatedCrudService<TireBattery> {
  constructor(@InjectRepository(TireBattery) repo: Repository<TireBattery>) {
    super(repo, 'tireBattery');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
