import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Grease } from './entities/grease.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { GreasePaginationDtoOut } from './dto/pagination-grease.dto';
import { CreateGreaseInput } from './dto/create-grease.input';
import { UpdateGreaseInput } from './dto/update-grease.input';
import { GreaseType } from '../grease-type/entities/grease-type.entity';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class GreaseService extends CrudServiceBase<Grease> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(Grease));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<GreasePaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.conecction
        .getRepository(Grease)
        .createQueryBuilder('grease')
        .leftJoinAndSelect('grease.greaseType', 'greaseType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Grease> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Grease).findOne({
        where: { id },
        relations: ['greaseType'],
      });
    });
  }

  async createGrease(createGrease: CreateGreaseInput): Promise<Grease> {
    return await this.conecction.transaction(async (transactionManager) => {
      const greaseType = await transactionManager
        .getRepository(GreaseType)
        .findOneOrFail({
          where: { id: createGrease.greaseTypeId },
        });

      const grease = new Grease();
      grease.name = createGrease.name;
      grease.greaseType = greaseType;
      grease.description = createGrease.description;
      grease.manufacturer = createGrease.manufacturer;
      grease.partNumber = createGrease.partNumber;

      return await transactionManager.getRepository(Grease).save(grease);
    });
  }

  async updateGrease(updateGrease: UpdateGreaseInput): Promise<Grease> {
    return await this.conecction.transaction(async (transactionManager) => {
      const greaseOnDB = await transactionManager
        .getRepository(Grease)
        .findOneOrFail({
          where: { id: updateGrease.id },
          relations: ['greaseType'],
        });

      if (updateGrease.greaseTypeId) {
        const greaseType = await transactionManager
          .getRepository(GreaseType)
          .findOneOrFail({
            where: { id: updateGrease.greaseTypeId },
          });
        greaseOnDB.greaseType = greaseType;
      }

      reasign(updateGrease, greaseOnDB, ['id', 'greaseTypeId']);

      return await transactionManager.getRepository(Grease).save(greaseOnDB);
    });
  }

  async removeGrease(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Grease[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.conecction
      .getRepository(Grease)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
