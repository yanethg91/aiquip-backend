import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentClassifierInput } from './dto/create-equipment-classifier.input';
import { UpdateEquipmentClassifierInput } from './dto/update-equipment-classifier.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  reasign,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { EquipmentClassifierPaginationDtoOut } from './dto/paginate-equipment-classifier.dto';

@Injectable()
export class EquipmentClassifierService extends CrudServiceBase<EquipmentClassifier> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentClassifier));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EquipmentClassifierPaginationDtoOut> {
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
        .getRepository(EquipmentClassifier)
        .createQueryBuilder('equipmentClassifier'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EquipmentClassifier> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentClassifier)
        .findOneOrFail({
          where: {
            id: id,
          },
          relations: [
            'equipmentType',
            'machinaryType',
            'contry',
            'brand',
            'model',
          ],
        });
    });
  }

  async createEquipmentClassifier(
    createEquipmentClassifier: CreateEquipmentClassifierInput,
  ): Promise<EquipmentClassifier> {
    console.log(createEquipmentClassifier);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentClassifier)
        .save(createEquipmentClassifier);
    });
  }

  async updateEquipmentClassifier(
    updateEquipmentClassifier: UpdateEquipmentClassifierInput,
  ): Promise<EquipmentClassifier> {
    return await this.connection.transaction(async (transactionManager) => {
      const classifierOnDB = await transactionManager
        .getRepository(EquipmentClassifier)
        .findOneOrFail({
          where: {
            id: updateEquipmentClassifier.id,
          },
        });

      reasign(updateEquipmentClassifier, classifierOnDB, ['id']);

      return await transactionManager
        .getRepository(EquipmentClassifier)
        .save(classifierOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: EquipmentClassifier[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['docMincon']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(EquipmentClassifier)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
