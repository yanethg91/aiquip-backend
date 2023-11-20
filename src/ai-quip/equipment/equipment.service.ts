import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { Equipment } from './entities/equipment.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  reasign,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { EquipmentPaginationDtoOut } from './dto/pagination-equipment.dto';

@Injectable()
export class EquipmentService extends CrudServiceBase<Equipment> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Equipment));
  }

  async findAllPagination(
    paginate: PaginateDTO,
    // TODO(SECURITY): Este es el usuario inyectado por la seguridad
    // user: User
  ): Promise<EquipmentPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields = [],
      sortField,
      orSearchFields,
      select = [],
      reports,
    } = paginate;
    // TODO(SECURITY): Acá se debe llamar al método que dado el legalPerson de usuario devuelva un array de legalPerson
    // const legalPersonAccess: string[] = legalPersonSubordinates(user.legalPerson);
    // if (!select.some((s) => s.key === 'equipment.legalPerson'))
    //   select.push({
    //     key: 'equipment.legalPerson',
    //     alias: 'legalPerson',
    //   });
    // searchFields.push({
    //   field: 'legalPerson.id',
    //   operation: AllowedOperation.IN,
    //   values: legalPersonAccess,
    // });

    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection.getRepository(Equipment).createQueryBuilder('equipment'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Equipment).findOneOrFail({
        where: {
          id: id,
        },
        relations: [
          'equipment-classifier',
          'technical_state',
          'current_situation',
          'province',
          'legal_person',
          'uom',
        ],
      });
    });
  }

  /**
   * Creates a Equipment Classifier entity
   * @param createEquipment
   */
  async createEquipment(
    createEquipment: CreateEquipmentInput,
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Equipment)
        .save(createEquipment);
    });
  }

  async updateEquipment(
    updateEquipment: UpdateEquipmentInput,
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentOnDB = await transactionManager
        .getRepository(Equipment)
        .findOneOrFail({
          where: {
            id: updateEquipment.id,
          },
        });

      reasign(updateEquipment, equipmentOnDB, ['id']);

      return await transactionManager
        .getRepository(Equipment)
        .save(equipmentOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Equipment[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Equipment)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
