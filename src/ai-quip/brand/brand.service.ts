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
import { BrandDto } from './dto/brand.dto';
import { AllowedOperation } from '@ai-package/nest-common';
import { CantDeleteAllElements } from 'src/common/error-handler/delete.error';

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

  //Remove nuevo con las relaciones
  /* async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: BrandDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'brand.id',
            values: ids,
            operation: AllowedOperation.IN,
          },
        ],
        select: [
          {
            key: 'brand.models',
            alias: 'models',
          },
        ],
      })
    ).items;

    let hasRelations = false;

    const idForDelete = leftId
      .filter((data) => {
        if (data.models.length > 0) {
          hasRelations = true;
        }
        return data.models.length < 1;
      })
      .map((data) => data.id);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(Brand).delete(idForDelete);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos. ${
          hasRelations ? 'Algunos elementos poseen relaciones' : ''
        }`,
      );
    }
    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements('Error del servidor al eliminar');
    }
    return true;
  }*/

  /*async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: string[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'id',
            values: ids,
            operation: AllowedOperation.IN,
          },
        ],
      })
    ).items.map((data) => data.id);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(Brand).delete(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(`Error del servidor al borrar.`);
    }

    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos.`,
      );
    }
    return true;
  }*/

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: BrandDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'brand.id',
            values: ids,
            operation: AllowedOperation.IN,
          },
        ],
        select: [
          {
            key: 'brand.models',
            alias: 'models',
          },
        ],
      })
    ).items;

    let hasRelations = false;

    const idForDelete = leftId
      .filter((data) => {
        if (data.models.length > 0) {
          hasRelations = true;
        }
        return data.models.length < 1;
      })
      .map((data) => data.id);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(Brand).delete(idForDelete);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos. ${
          hasRelations ? 'Algunos elementos poseen relaciones' : ''
        }`,
      );
    }
    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements('Error del servidor al eliminar');
    }
    return true;
  }
}
