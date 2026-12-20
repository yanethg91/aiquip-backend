import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { EquipmentGroup } from './equipment-group.entity';

@Injectable()
export class EquipmentGroupService extends PaginatedCrudService<EquipmentGroup> {
  constructor(@InjectRepository(EquipmentGroup) repo: Repository<EquipmentGroup>) {
    super(repo, 'equipmentGroup');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
