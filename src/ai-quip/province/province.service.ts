import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { Province } from './entities/province.entity';
import { ProvincePaginationDtoOut } from './dto/pagination-province.dto';
import { CreateProvinceInput } from './dto/create-province.input';

@Injectable()
export class ProvinceService extends CrudServiceBase<Province> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Province));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<ProvincePaginationDtoOut> {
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
      this.connection.getRepository(Province).createQueryBuilder('province'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Province> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Province).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createProvince(createProvince: CreateProvinceInput): Promise<Province> {
    console.log(createProvince);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Province)
        .save(createProvince);
    });
  }

  // async updateProvince(updateProvince: UpdateProvinceInput): Promise<Province> {
  //   return await this.connection.transaction(async (transactionManager) => {
  //     const provinceOnDB = await transactionManager
  //       .getRepository(Province)
  //       .findOne({
  //         where: {
  //           id: updateProvince.id,
  //         },
  //       });

  //     reasign(updateProvince, provinceOnDB, ['id']);

  //     return await transactionManager
  //       .getRepository(Province)
  //       .save(provinceOnDB);
  //   });
  // }

  // async remove(ids: string[]): Promise<boolean> {
  //   ValidatorsCustom.emptyArray(ids);

  //   let leftId: Province[] = await this.findByIds(ids, true);

  //   leftId = this.excludeWithRelations(leftId, ['equipment']);

  //   ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

  //   await this.connection
  //     .getRepository(Province)
  //     .delete(leftId.map((data) => data.id));

  //   ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

  //   return true;
  // }
}
