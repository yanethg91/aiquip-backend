import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { DigitalExpediente } from './digital-expediente.entity';

@Injectable()
export class DigitalExpedienteService extends PaginatedCrudService<DigitalExpediente> {
  constructor(@InjectRepository(DigitalExpediente) repo: Repository<DigitalExpediente>) {
    super(repo, 'digitalExpediente');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
