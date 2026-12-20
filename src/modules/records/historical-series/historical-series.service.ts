import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { HistoricalSeries } from './historical-series.entity';

@Injectable()
export class HistoricalSeriesService extends PaginatedCrudService<HistoricalSeries> {
  constructor(@InjectRepository(HistoricalSeries) repo: Repository<HistoricalSeries>) {
    super(repo, 'historicalSeries');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
