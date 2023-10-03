import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { CreateBrandInput } from './dto/create-brand.input';
import { UpdateBrandInput } from './dto/update-brand.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { BrandPaginationDtoOut } from './dto/pagination-brand.dto';
import { Brand } from './entities/brand.entity';
import { BrandDto } from './dto/brand.dto';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';

@Injectable()
export class BrandService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<BrandPaginationDtoOut> {
    throw new BadRequestException('Some');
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

    let leftId: BrandDto[] = (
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

    leftId = leftId.filter((data) => {
      if (data.models.length > 0) {
        hasRelations = true;
      }
      return data.models.length < 1;
    });

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(Brand).softRemove(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(`Error del servidor al elmiminar`);
    }
    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos. ${
          hasRelations ? 'Algunos elementos poseen relaciones' : ''
        }`,
      );
    }
    return true;
  }
}
