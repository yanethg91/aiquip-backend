import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvComponent } from './inv-component.entity';

@Injectable()
export class InvComponentService extends PaginatedCrudService<InvComponent> {
  constructor(@InjectRepository(InvComponent) repo: Repository<InvComponent>) {
    super(repo, 'invComponent');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
