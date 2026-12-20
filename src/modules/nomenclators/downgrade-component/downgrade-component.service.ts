import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { DowngradeComponent } from './downgrade-component.entity';

@Injectable()
export class DowngradeComponentService extends PaginatedCrudService<DowngradeComponent> {
  constructor(@InjectRepository(DowngradeComponent) repo: Repository<DowngradeComponent>) {
    super(repo, 'downgradeComponent');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
