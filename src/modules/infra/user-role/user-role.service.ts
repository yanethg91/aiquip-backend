import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { UserRole } from './user-role.entity';

@Injectable()
export class UserRoleService extends PaginatedCrudService<UserRole> {
  constructor(@InjectRepository(UserRole) repo: Repository<UserRole>) {
    super(repo, 'userRole');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
