import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CreateMachineryTypeInput } from './dto/create-Machinery-type.input';
import { MachineryTypeDto } from './dto/Machinery-type.dto';
import { MachineryTypePaginationDtoOut } from './dto/pagination-Machinery-type.dto';
import { UpdateMachineryTypeInput } from './dto/update-Machinery-type.input';
import { MachineryType } from './entities/Machinery-type.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';

@Injectable()
export class MachineryTypeService extends CrudServiceBase<MachineryType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(MachineryType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<MachineryTypePaginationDtoOut> {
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
      this.connection
        .getRepository(MachineryType)
        .createQueryBuilder('Machinerytype'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<MachineryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachineryType)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createMachineryType(
    createMachineryType: CreateMachineryTypeInput,
  ): Promise<MachineryType> {
    console.log(createMachineryType);
    return await this.connection.transaction(async (transactionManager) => {
      console.log('HERE');
      const p = await transactionManager.getRepository(MachineryType).save({
        name: createMachineryType.name,
      });
      console.log(p);
      return p;
    });
  }

  async updateMachineryType(
    updateMachineryType: UpdateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const machinerytypeOnDB = await transactionManager
        .getRepository(MachineryType)
        .findOne({
          where: {
            id: updateMachineryType.id,
          },
        });

      reasign(updateMachineryType, machinerytypeOnDB, ['id']);

      return await transactionManager
        .getRepository(MachineryType)
        .save(machinerytypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: MachineryType[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection.getRepository(MachineryType).softDelete(ids);

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
