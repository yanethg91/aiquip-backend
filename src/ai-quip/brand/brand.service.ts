import { CreateBrandInput } from './dto/create-brand.input';
import { UpdateBrandInput } from './dto/update-brand.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { BrandPaginationDtoOut } from './dto/pagination-brand.dto';
import { Brand } from './entities/brand.entity';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class BrandService extends CrudServiceBase<Brand> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Brand));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<BrandPaginationDtoOut> {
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
      this.connection.getRepository(Brand).createQueryBuilder('brand'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Brand> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Brand).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createBrand(createBrand: CreateBrandInput): Promise<Brand> {
    console.log(createBrand);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Brand).save(createBrand);
    });
  }

  async updateBrand(updateBrand: UpdateBrandInput): Promise<Brand> {
    return await this.connection.transaction(async (transactionManager) => {
      const brandOnDB = await transactionManager
        .getRepository(Brand)
        .findOneOrFail({
          where: {
            id: updateBrand.id,
          },
        });

      reasign(updateBrand, brandOnDB, ['id']);

      return await transactionManager.getRepository(Brand).save(brandOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: Brand[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['models', 'classifier']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Brand)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
