import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Tariff } from './tariff.entity';

@Injectable()
export class TariffService extends PaginatedCrudService<Tariff> {
  constructor(@InjectRepository(Tariff) repo: Repository<Tariff>) {
    super(repo, 'tariff');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
