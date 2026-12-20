import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Insumo, InsumoPrice } from './insumo.entity';

@Injectable()
export class InsumoService {
  constructor(
    @InjectRepository(Insumo) private readonly repo: Repository<Insumo>,
    @InjectRepository(InsumoPrice) private readonly priceRepo: Repository<InsumoPrice>,
  ) {}

  async findPaginated(dto?: any) {
    const qb = this.repo.createQueryBuilder('insumo');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items };
  }

  async createFromNomenclators(input: { items: any[] }): Promise<Insumo[]> {
    const created: Insumo[] = [];
    for (const item of input.items ?? []) {
      const entity = this.repo.create({
        description: item.description,
        classification: item.classification,
        currentPrice: item.price,
      });
      const saved = await this.repo.save(entity);
      if (item.price != null) {
        await this.priceRepo.save(
          this.priceRepo.create({
            insumo: saved,
            insumoId: saved.id,
            price: item.price,
            startDate: item.startDate ? new Date(item.startDate) : new Date(),
            isCurrent: true,
          }),
        );
      }
      created.push(saved);
    }
    return created;
  }

  async update(input: any) {
    const { id, ...rest } = input;
    await this.repo.update(id, rest);
    return this.repo.findOne({ where: { id } });
  }

  async remove(ids: string[]) {
    await this.repo.delete(ids);
    return true;
  }

  async getPrices(insumoId: string) {
    return this.priceRepo.find({ where: { insumoId }, order: { startDate: 'DESC' } });
  }

  async addPrice(input: { insumoId: string; price: number; startDate: string }) {
    // Cierra el precio vigente anterior
    await this.priceRepo.update(
      { insumoId: input.insumoId, isCurrent: true },
      { isCurrent: false, endDate: new Date(input.startDate) },
    );
    return this.priceRepo.save(
      this.priceRepo.create({
        insumoId: input.insumoId,
        insumo: { id: input.insumoId },
        price: input.price,
        startDate: new Date(input.startDate),
        isCurrent: true,
      }),
    );
  }

  async removePrice(id: string) {
    await this.priceRepo.delete(id);
    return true;
  }
}
