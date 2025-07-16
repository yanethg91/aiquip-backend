import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateUomTypeInput } from './dto/create-uom-type.input';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { UomType } from './entities/uom-type.entity';
import { UomTypePaginationDtoOut } from './dto/pagination-uom-type.dto';
import { checkDimensionsUtil } from './util/check-dimensions.util';

@Injectable()
export class UomTypeService extends CrudServiceBase<UomType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(UomType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<UomTypePaginationDtoOut> {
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
      this.connection.getRepository(UomType).createQueryBuilder('uomtype'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<UomType> {
    return await this.connection.getRepository(UomType).findOneOrFail({
      where: {
        id: id,
      },
    });
  }

  async getOneUomType(id: string): Promise<UomType> {
    const uomtype = await this.connection.getRepository(UomType).findOne({
      where: {
        id: id,
      },
    });
    return uomtype;
  }

  async createUomType(createUomType: CreateUomTypeInput): Promise<UomType> {
    await checkDimensionsUtil(this.connection, createUomType);

    try {
      return await this.connection.transaction(async (transactionManager) => {
        return await transactionManager
          .getRepository(UomType)
          .save(createUomType);
      });
    } catch (e) {
      throw new BadRequestException(
        'Problemas de conexión con la base de datos',
      );
    }
  }
}
