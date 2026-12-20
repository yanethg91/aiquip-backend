import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Notification } from './notification.entity';

@Injectable()
export class NotificationService extends PaginatedCrudService<Notification> {
  constructor(@InjectRepository(Notification) repo: Repository<Notification>) {
    super(repo, 'notification');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
