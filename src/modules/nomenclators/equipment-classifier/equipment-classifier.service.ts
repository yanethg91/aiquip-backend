import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { EquipmentClassifier } from './equipment-classifier.entity';

@Injectable()
export class EquipmentClassifierService extends PaginatedCrudService<EquipmentClassifier> {
  constructor(@InjectRepository(EquipmentClassifier) repo: Repository<EquipmentClassifier>) {
    super(repo, 'equipmentClassifier');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
