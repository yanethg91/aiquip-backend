import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { LegalPersonRegistry } from './legal-person-registry.entity';

@Injectable()
export class LegalPersonRegistryService extends PaginatedCrudService<LegalPersonRegistry> {
  constructor(@InjectRepository(LegalPersonRegistry) repo: Repository<LegalPersonRegistry>) {
    super(repo, 'legalPersonRegistry');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
