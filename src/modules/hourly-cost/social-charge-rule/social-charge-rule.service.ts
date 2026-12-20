import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { SocialChargeRule } from './social-charge-rule.entity';

@Injectable()
export class SocialChargeRuleService extends PaginatedCrudService<SocialChargeRule> {
  constructor(@InjectRepository(SocialChargeRule) repo: Repository<SocialChargeRule>) {
    super(repo, 'socialChargeRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
