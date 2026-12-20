import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { ReportFavorite } from './report-favorite.entity';

@Injectable()
export class ReportFavoriteService extends PaginatedCrudService<ReportFavorite> {
  constructor(@InjectRepository(ReportFavorite) repo: Repository<ReportFavorite>) {
    super(repo, 'reportFavorite');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
