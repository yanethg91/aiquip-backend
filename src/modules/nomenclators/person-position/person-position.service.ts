import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { PersonPosition } from './person-position.entity';
import { LegalPersonService } from '../../legal-person/legal-person.service';

@Injectable()
export class PersonPositionService extends PaginatedCrudService<PersonPosition> {
  constructor(
    @InjectRepository(PersonPosition) repo: Repository<PersonPosition>,
    private readonly legalPersonService: LegalPersonService,
  ) {
    super(repo, 'personPosition');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** Personas y cargos de la entidad y de todas sus descendientes. */
  async findPaginatedWithDescendants(dto?: PaginateDTO, legalPersonId?: string) {
    const scopeIds = legalPersonId
      ? await this.legalPersonService.collectSelfAndDescendants([legalPersonId])
      : null;
    return this.findAllPagination(dto, [
      (qb) => {
        if (scopeIds) {
          qb.andWhere('personPosition.legalPersonId IN (:...ids)', { ids: scopeIds });
        }
      },
    ]);
  }

  async create(input: any) {
    const { legalPersonId, ...rest } = input;
    const entity: any = { ...rest };
    if (legalPersonId) entity.legalPersonId = legalPersonId;
    return this.repo.save(this.repo.create(entity));
  }

  async update(input: any) {
    const { id, legalPersonId, ...rest } = input;
    const update: any = { ...rest };
    if (legalPersonId) update.legalPersonId = legalPersonId;
    await this.repo.update(id, update);
    return this.repo.findOne({ where: { id } });
  }

  async remove(ids: string[], legalPersonId?: string) {
    await this.repo.delete(ids as any);
    return true;
  }
}
