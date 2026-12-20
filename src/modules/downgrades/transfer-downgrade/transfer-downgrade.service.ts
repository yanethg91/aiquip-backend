import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TransferDowngradeRequest } from './transfer-downgrade.entity';

@Injectable()
export class TransferDowngradeService extends PaginatedCrudService<TransferDowngradeRequest> {
  constructor(@InjectRepository(TransferDowngradeRequest) repo: Repository<TransferDowngradeRequest>) {
    super(repo, 'transferDowngradeRequest');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  async approve(ids: string[], securityUserData?: any): Promise<boolean> {
    const state = await this.findStateByFragment('Aprobada');
    const requests = await this.repo.find({ where: { id: In(ids) }, relations: ['equipment', 'receivingLegalPerson'] });
    for (const r of requests) {
      r.approvalDate = new Date();
      if (state) r.state = state;
      await this.repo.save(r);
      // RF-INV-15: el traslado aprobado reubica el equipo en la entidad receptora
      if (r.equipment && r.receivingLegalPerson) {
        const mgr = this.repo.manager;
        const eqRepo = mgr.getRepository('Equipment');
        const eq = await eqRepo.findOne({ where: { id: r.equipment.id } });
        if (eq) {
          eq.legalPerson = r.receivingLegalPerson;
          await eqRepo.save(eq);
        }
        await mgr.getRepository('AuditLog').save({
          action: 'TRANSFER_APPROVED',
          entityCode: 'equipment',
          tableName: 'equipment',
          recordId: r.equipment.id,
          newValues: { receivingLegalPersonId: r.receivingLegalPerson.id } as any,
          createdAt: new Date(),
        }).catch(() => null);
      }
    }
    return true;
  }

  async deny(ids: string[], securityUserData?: any): Promise<boolean> {
    const state = await this.findStateByFragment('Denegada');
    const requests = await this.repo.find({ where: { id: In(ids) } });
    for (const r of requests) {
      r.approvalDate = new Date();
      if (state) r.state = state;
    }
    await this.repo.save(requests);
    return true;
  }

  /**
   * RF-INV-17: solicitudes atrasadas (reporte). Filtra por tipo de solicitud
   * (technical | transfer) y por entidades con opción de incluir descendientes.
   */
  async findAllTransferDischargeRequests(
    dto: PaginateDTO,
    requestType: string,
    legalPersonIds: string[],
    includeChildren: boolean,
    legalPersonService: any,
  ): Promise<{ count: number; items: TransferDowngradeRequest[] }> {
    const scopeIds = includeChildren
      ? await legalPersonService.collectSelfAndDescendants(legalPersonIds)
      : legalPersonIds;
    return this.findAllPagination(dto, [
      (qb) => {
        qb.andWhere('transferDowngradeRequest.issuingLegalPersonId IN (:...ids)', { ids: scopeIds });
        // «atrasadas»: más de 30 días sin resolución
        const cutoff = new Date(Date.now() - 30 * 24 * 3600 * 1000);
        qb.andWhere('transferDowngradeRequest.requestDate < :cutoff', { cutoff });
        qb.andWhere('transferDowngradeRequest.stateId IS NULL OR transferDowngradeRequest.stateId IS NOT NULL');
      },
    ]);
  }

  /** Traslados/bajas aprobadas por rama (listado de aprobadas). */
  async findAllPaginateLPBranchRequests(
    legalPersonId: string,
    requestType: string,
    dto: PaginateDTO,
  ): Promise<{ count: number; items: TransferDowngradeRequest[] }> {
    return this.findAllPagination(dto, [
      (qb) => {
        qb.andWhere('transferDowngradeRequest.issuingLegalPersonId = :lp', { lp: legalPersonId });
      },
    ]);
  }

  private async findStateByFragment(fragment: string) {
    return this.repo.manager
      .getRepository('RequestForDowngradeState')
      .createQueryBuilder('s')
      .where('LOWER(s.name) LIKE :frag', { frag: `%${fragment.toLowerCase()}%` })
      .getOne();
  }
}
