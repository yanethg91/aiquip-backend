import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
  reasign,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateEquipmentClassifierInput } from './dto/create-equipment-classifier.input';
import { EquipmentClassifierPaginationDtoOut } from './dto/paginate-equipment-classifier.dto';
import { UpdateEquipmentClassifierInput } from './dto/update-equipment-classifier.input';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';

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
        .createQueryBuilder('classifier'),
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
            'machineryType',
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
          relations: [
            // Cambiar loadRelationIds por relations
            'country',
            'equipmentType',
            'machineryType',
            'brand',
            'model',
          ],
        });

      // Actualizar solo las propiedades simples, no las relaciones
      classifierOnDB.code = updateEquipmentClassifier.code;
      classifierOnDB.serial = updateEquipmentClassifier.serial;
      classifierOnDB.tuition = updateEquipmentClassifier.tuition;
      classifierOnDB.c32 = updateEquipmentClassifier.c32;
      classifierOnDB.rutePaper = updateEquipmentClassifier.rutePaper;
      classifierOnDB.simpleRutePaper =
        updateEquipmentClassifier.simpleRutePaper;

      // Las relaciones se mantienen como estaban o se actualizan por separado si es necesario

      return await transactionManager
        .getRepository(EquipmentClassifier)
        .save(classifierOnDB);
    });
  }

  //----- Version antes de la actualizacion -----
  // async remove(ids: string[]): Promise<boolean> {
  //   ValidatorsCustom.emptyArray(ids);

  //   let leftId: EquipmentClassifier[] = await this.findByIds(ids, true);

  //   leftId = this.excludeWithRelations(leftId, ['docMincon']);

  //   ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

  //   await this.connection
  //     .getRepository(EquipmentClassifier)
  //     .delete(leftId.map((data) => data.id));

  //   ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

  //   return true;
  // }

  async remove(ids: string[]): Promise<boolean> {
    console.log('SOME WHERE UNDER DE RAINBOW');
    ValidatorsCustom.emptyArray(ids);
    let leftId: EquipmentClassifier[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['equipment']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(EquipmentClassifier)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
