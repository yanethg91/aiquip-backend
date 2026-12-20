import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { EquipmentType } from './equipment-type.entity';

@Injectable()
export class EquipmentTypeService extends PaginatedCrudService<EquipmentType> {
  constructor(@InjectRepository(EquipmentType) repo: Repository<EquipmentType>) {
    super(repo, 'equipmentType');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
