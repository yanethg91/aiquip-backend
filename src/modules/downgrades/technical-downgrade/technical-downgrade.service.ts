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
    const requests = await this.repo.find({ where: { id: In(ids) }, relations: ['equipment'] });
    const mgr = this.repo.manager;
    for (const r of requests) {
      r.approvalDate = new Date();
      if (state) r.state = state;
      r.approvedByName = approver;
      r.approvedByPosition = securityUserData?.roles?.[0]?.name ?? null;
      await this.repo.save(r);
      // RF-INV-16: la baja técnica aprobada retira el equipo del activo
      if (r.equipment) {
        await mgr.getRepository('Equipment').update(r.equipment.id, {
          isDecommissioned: true,
          sDecommissioned: true,
          downgradeDate: r.stoppageDate ?? new Date(),
          downgradeType: 'TECNICA',
        });
        await mgr.getRepository('AuditLog').save({
          action: 'TECHNICAL_DOWNGRADE_APPROVED',
          entityCode: 'equipment',
          tableName: 'equipment',
          recordId: r.equipment.id,
          newValues: { isDecommissioned: true } as any,
          createdAt: new Date(),
        }).catch(() => null);
      }
    }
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
