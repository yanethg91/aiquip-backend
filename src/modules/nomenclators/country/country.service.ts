import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Country } from './country.entity';

@Injectable()
export class CountryService extends PaginatedCrudService<Country> {
  constructor(@InjectRepository(Country) repo: Repository<Country>) {
    super(repo, 'country');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
