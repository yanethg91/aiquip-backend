import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvTechnicalSheet } from './inv-technical-sheet.entity';

@Injectable()
export class InvTechnicalSheetService extends PaginatedCrudService<InvTechnicalSheet> {
  constructor(@InjectRepository(InvTechnicalSheet) repo: Repository<InvTechnicalSheet>) {
    super(repo, 'invTechnicalSheet');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
