import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Structure } from './structure.entity';

@Injectable()
export class StructureService {
  constructor(@InjectRepository(Structure) private readonly repo: Repository<Structure>) {}

  async findPaginated(page?: any) {
    const qb = this.repo.createQueryBuilder('structure');
    if (page?.skip != null) qb.skip(page.skip);
    if (page?.take != null) qb.take(page.take);
    const [items, totalItems] = await qb.getManyAndCount();
    return {
      items,
      meta: {
        totalItems,
        totalPages: page?.take ? Math.ceil(totalItems / page.take) : totalItems ? 1 : 0,
      },
    };
  }

  async organizationIdByLegalPerson(legalPersonId: string) {
    const structure = await this.repo.findOne({ where: { legalPerson: { id: legalPersonId } } });
    return structure?.organizationId ?? null;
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

  async remove(ids: string[]) {
    await this.repo.delete(ids ?? []);
    return true;
  }
}
