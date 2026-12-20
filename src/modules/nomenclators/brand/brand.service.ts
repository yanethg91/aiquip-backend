import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Brand } from './brand.entity';

@Injectable()
export class BrandService extends PaginatedCrudService<Brand> {
  constructor(@InjectRepository(Brand) repo: Repository<Brand>) {
    super(repo, 'brand');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
