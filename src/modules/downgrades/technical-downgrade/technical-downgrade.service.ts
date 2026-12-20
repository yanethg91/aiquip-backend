import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TechnicalDowngradeRequest } from './technical-downgrade.entity';

@Injectable()
export class TechnicalDowngradeService extends PaginatedCrudService<TechnicalDowngradeRequest> {
  constructor(@InjectRepository(TechnicalDowngradeRequest) repo: Repository<TechnicalDowngradeRequest>) {
    super(repo, 'technicalDowngradeRequest');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** RF-INV-16: aprobar con registro de fecha, responsable y estado. */
  async approve(ids: string[], securityUserData?: any): Promise<boolean> {
    const state = await this.findStateByFragment('Aprobada');
    const approver = securityUserData?.fullName ?? securityUserData?.firstName ?? null;
    const requests = await this.repo.find({ where: { id: In(ids) } });
    for (const r of requests) {
      r.approvalDate = new Date();
      if (state) r.state = state;
      r.approvedByName = approver;
      r.approvedByPosition = securityUserData?.roles?.[0]?.name ?? null;
    }
    await this.repo.save(requests);
    return true;
  }

  /** RF-INV-16: denegar con registro de fecha y responsable. */
  async deny(ids: string[], securityUserData?: any): Promise<boolean> {
    const state = await this.findStateByFragment('Denegada');
    const approver = securityUserData?.fullName ?? securityUserData?.firstName ?? null;
    const requests = await this.repo.find({ where: { id: In(ids) } });
    for (const r of requests) {
      r.approvalDate = new Date();
      if (state) r.state = state;
      r.approvedByName = approver;
      r.approvedByPosition = securityUserData?.roles?.[0]?.name ?? null;
    }
    await this.repo.save(requests);
    return true;
  }

  private async findStateByFragment(fragment: string) {
    return this.repo.manager
      .getRepository('RequestForDowngradeState')
      .createQueryBuilder('s')
      .where('LOWER(s.name) LIKE :frag', { frag: `%${fragment.toLowerCase()}%` })
      .getOne();
  }
}
