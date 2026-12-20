import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvEquipment } from './inv-equipment.entity';

@Injectable()
export class InvEquipmentService extends PaginatedCrudService<InvEquipment> {
  constructor(@InjectRepository(InvEquipment) repo: Repository<InvEquipment>) {
    super(repo, 'invEquipment');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
