import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { WorkflowStatus } from '../workflow-status/workflow-status.entity';
import { TechLowType } from '../tech-low-type/tech-low-type.entity';
import { TransferDowngradeType } from '../transfer-downgrade-type/transfer-downgrade-type.entity';
import { RequestForDowngradeState } from '../request-downgrade-state/request-downgrade-state.entity';
import { WorkflowStatusTransition, CreateWfsTransitionResult } from './workflow-status-transition.entity';
import { LegalPerson } from '../../legal-person/legal-person.entity';

@Injectable()
export class WorkflowService {
  constructor(
    @InjectRepository(WorkflowStatus) private readonly statusRepo: Repository<WorkflowStatus>,
    @InjectRepository(TechLowType) private readonly techLowTypeRepo: Repository<TechLowType>,
    @InjectRepository(TransferDowngradeType) private readonly transferTypeRepo: Repository<TransferDowngradeType>,
    @InjectRepository(RequestForDowngradeState) private readonly stateRepo: Repository<RequestForDowngradeState>,
    @InjectRepository(WorkflowStatusTransition) private readonly transitionRepo: Repository<WorkflowStatusTransition>,
  ) {}

  // ---------- WorkflowStatus ----------
  async statusesPaginated(dto?: PaginateDTO) {
    const qb = this.statusRepo.createQueryBuilder('workflowStatus');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    if (dto?.sortField?.selector) {
      qb.orderBy(`workflowStatus.${dto.sortField.selector}`, dto.sortField.desc ? 'DESC' : 'ASC');
    }
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  async findOneWorkflowStatusByTypeId(typeId: number): Promise<WorkflowStatus | null> {
    return this.statusRepo.findOne({ where: { typeId } });
  }

  createStatus(input: any) {
    return this.statusRepo.save(this.statusRepo.create(input));
  }

  async updateStatus(input: any) {
    const { id, ...rest } = input;
    await this.statusRepo.update(id, rest);
    return this.statusRepo.findOne({ where: { id } });
  }

  removeStatuses(ids: string[]) {
    return this.statusRepo.delete(ids).then(() => true);
  }

  // ---------- TechLowType ----------
  async techLowTypesPaginated(dto?: PaginateDTO) {
    const qb = this.techLowTypeRepo.createQueryBuilder('techLowType');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  findAllTechLowType() {
    return this.techLowTypeRepo.find();
  }

  findOneTechLowTypeByTypeId(typeId: number) {
    return this.techLowTypeRepo.findOne({ where: { typeId } });
  }

  // ---------- TransferDowngradeType ----------
  async transferTypesPaginated(dto?: PaginateDTO) {
    const qb = this.transferTypeRepo.createQueryBuilder('transferDowngradeType');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  findTransferDowngradeTypeById(id: string) {
    return this.transferTypeRepo.findOne({ where: { id } });
  }

  findTransferDowngradeTypeByName(name: string) {
    return this.transferTypeRepo.findOne({ where: { name } });
  }

  // ---------- RequestForDowngradeState ----------
  async statesPaginated(dto?: PaginateDTO) {
    const qb = this.stateRepo.createQueryBuilder('requestForDowngradeState');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  findRequestForDowngradeStateById(id: string) {
    return this.stateRepo.findOne({ where: { id }, relations: ['state'] });
  }

  findOneByTechLowName(name: string) {
    return this.stateRepo.findOne({ where: { name }, relations: ['downgradeType'] });
  }

  // ---------- WorkflowStatusTransition ----------
  async transitionsPaginated(dto?: PaginateDTO) {
    const qb = this.transitionRepo.createQueryBuilder('workflowStatusTransition');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    const filled = await Promise.all(items.map((t) => this.loadTransitionRelations(t)));
    return { count, items: filled };
  }

  private async loadTransitionRelations(t: WorkflowStatusTransition): Promise<WorkflowStatusTransition> {
    const found = await this.transitionRepo.findOne({
      where: { id: t.id },
      relations: ['initialWorkflowStatus', 'finalWorkflowStatus', 'techLowTypes', 'legalPersons'],
    });
    return found ?? t;
  }

  /**
   * Crea transiciones en lote (RF-NOM-11): una por cada tipo de baja seleccionado,
   * saltando los que ya tienen una transición equivalente.
   */
  async createWfsTransition(input: any): Promise<CreateWfsTransitionResult> {
    const { techLowTypes = [], legalPersons = [], initialWorkflowStatus, finalWorkflowStatus, ...flags } = input;
    const created: WorkflowStatusTransition[] = [];
    const existing: string[] = [];
    for (const techLowTypeId of techLowTypes) {
      const exists = await this.transitionRepo
        .createQueryBuilder('t')
        .innerJoin('t.techLowTypes', 'tl', 'tl.id = :techLowTypeId', { techLowTypeId })
        .andWhere('t.initialWorkflowStatusId = :initialId', { initialId: initialWorkflowStatus })
        .getOne();
      if (exists) {
        existing.push(techLowTypeId);
        continue;
      }
      const initial = initialWorkflowStatus ? await this.statusRepo.findOne({ where: { id: initialWorkflowStatus } }) : null;
      const final = finalWorkflowStatus ? await this.statusRepo.findOne({ where: { id: finalWorkflowStatus } }) : null;
      const techTypes = techLowTypeId ? await this.techLowTypeRepo.find({ where: { id: techLowTypeId } }) : [];
      const lps = legalPersons?.length ? await this.transitionRepo.manager.getRepository(LegalPerson).find({ where: { id: In(legalPersons) } }) : [];
      const entity = this.transitionRepo.create({
        techDischarge: flags.techDischarge ?? false,
        transfExtStructure: flags.transfExtStructure ?? false,
        transfAnotherOsde: flags.transfAnotherOsde ?? false,
        transfStructureSameOsde: flags.transfStructureSameOsde ?? false,
        transfUebSameStructure: flags.transfUebSameStructure ?? false,
        initialWorkflowStatus: initial,
        finalWorkflowStatus: final,
        techLowTypes: techTypes,
        legalPersons: lps,
      });
      created.push(await this.transitionRepo.save(entity));
    }
    return {
      success: true,
      createdCount: created.length,
      skippedCount: existing.length,
      existingTechLowTypeIds: existing,
      message: created.length
        ? `${created.length} transición(es) creada(s), ${existing.length} omitida(s) por existir`
        : 'No se creó ninguna transición nueva',
    };
  }

  async updateTransition(input: any) {
    const { id, ...rest } = input;
    await this.transitionRepo.update(id, rest);
    const updated = await this.transitionRepo.findOne({ where: { id } });
    return updated ? this.loadTransitionRelations(updated) : null;
  }

  async deleteTransitions(ids: string[]) {
    await this.transitionRepo.delete(ids);
    return true;
  }
}
