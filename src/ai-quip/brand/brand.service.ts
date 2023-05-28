import { Inject, Injectable } from '@nestjs/common';
import { CreateBrandInput } from './dto/create-brand.input';
import { UpdateBrandInput } from './dto/update-brand.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EngineType } from '../engine-type/entities/engine-type.entity';
import { BrandPaginationDtoOut } from './dto/pagination-brand.dto';
import { Brand } from './entities/brand.entity';

@Injectable()
export class BrandService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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
      const brandOnDB = await transactionManager.getRepository(Brand).findOne({
        where: {
          id: updateBrand.id,
        },
      });

      reasign(updateBrand, brandOnDB, ['id']);

      return await transactionManager.getRepository(Brand).save(brandOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager.getRepository(Brand).find({
        where: {
          id: In(ids),
        },
      });
      await transactionManager.getRepository(EngineType).softRemove(elements);
    });
  }
}
