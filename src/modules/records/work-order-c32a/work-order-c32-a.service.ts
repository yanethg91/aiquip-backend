import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { WorkOrderC32A } from './work-order-c32-a.entity';
import { assertCausalesValidas, assertInterrupcionesValidas } from '../../../common/enums/tiempos.enums';

@Injectable()
export class WorkOrderC32AService extends PaginatedCrudService<WorkOrderC32A> {
  constructor(@InjectRepository(WorkOrderC32A) repo: Repository<WorkOrderC32A>) {
    super(repo, 'workOrderC32A');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /**
   * RF-EXP-04/05/08: valida las causales de tiempos no efectivos y las claves
   * de interrupción cuando el payload las incluye. Los payloads antiguos sin
   * estas claves siguen aceptándose (compatibilidad hacia atrás).
   */
  private static validarCausalesYPayload(data: any): void {
    if (!data || typeof data !== 'object') return;
    assertCausalesValidas(data.causalesTiempos);
    assertInterrupcionesValidas(data.interrupciones);
  }

  async createWithValidation(input: any): Promise<WorkOrderC32A> {
    WorkOrderC32AService.validarCausalesYPayload(input?.data);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<WorkOrderC32A> {
    WorkOrderC32AService.validarCausalesYPayload(input?.data);
    return this.update(input);
  }
}
