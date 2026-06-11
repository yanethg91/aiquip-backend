/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  CrudServiceBase,
  PaginateDTO,
  ValidatorsCustom,
  //reasign,
} from '@ai-package/nest-common';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CreateEquipmentBatteryInput } from '../equipment-content/equipment-battery/dto/create-equipment-battery.input';
import { EquipmentBatteryService } from '../equipment-content/equipment-battery/equipment-battery.service';
import { CreateEquipmentEngineInput } from '../equipment-content/equipment-engine/dto/create-equipment-engine.input';
import { EquipmentEngineService } from '../equipment-content/equipment-engine/equipment-engine.service';
import { CreateEquipmentWheelInput } from '../equipment-content/equipment-wheel/dto/create-equipment-wheel.input';
import { EquipmentWheelService } from '../equipment-content/equipment-wheel/equipment-wheel.service';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { EquipmentPaginationDtoOut } from './dto/pagination-equipment.dto';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { Equipment } from './entities/equipment.entity';
import { IEquipmentFilterInterface } from './dto/equipment-filter.interface';
import { Structure } from '../structure/entities/structure.entity';
import { syncEquipment } from '../../config/util/utils';
import { EquipmentOperation } from '../../config/util/enums';
import { EquipmentWheel } from '../equipment-content/equipment-wheel/entities/equipment-wheel.entity';
import { EquipmentBattery } from '../equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentEngine } from '../equipment-content/equipment-engine/entities/equipment-engine.entity';

@Injectable()
export class EquipmentService extends CrudServiceBase<Equipment> {
  constructor(
    @Inject(DATA_CONNECTION) private connection: DataSource,
    private readonly wheelService: EquipmentWheelService,
    private readonly engineService: EquipmentEngineService,
    private readonly batteryService: EquipmentBatteryService,
  ) {
    super(connection.getRepository(Equipment));
  }

  async findAllPagination(
    paginate: PaginateDTO,
    legalPersonId?: string,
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

    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.currentSituation', 'currentSituation')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.country', 'country')
      .leftJoinAndSelect('classifier.machineryType', 'machineryType')
      .leftJoinAndSelect('equipment.province', 'province')
      .leftJoinAndSelect('equipment.equipmentBattery', 'equipmentBattery')
      .leftJoinAndSelect('equipment.equipmentEngine', 'equipmentEngine')
      .leftJoinAndSelect('equipmentEngine.engineType', 'engineType')
      .leftJoinAndSelect('equipmentEngine.uom', 'uom')
      .leftJoinAndSelect('equipment.equipmentWheel', 'equipmentWheel')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .leftJoinAndSelect('equipment.depreciation', 'depreciation')
      .leftJoinAndSelect('equipment.uomPF', 'uomPF')
      .leftJoinAndSelect('equipment.uomW', 'uomW')
      .leftJoinAndSelect('equipment.uomWG', 'uomWG')
      .where('equipment.isDecommissioned = :isDecommissioned', {
        isDecommissioned: false,
      });

    const whereParams: any = {};

    if (legalPersonId) {
      const legalPersonIds = await this.getLegalPersonIdsFromStructureHierarchy(
        legalPersonId,
      );

      queryBuilder.andWhere('legalPerson.id IN (:...legalPersonIds)');
      whereParams.legalPersonIds = legalPersonIds;
    }

    if (searchFields.length > 0) {
      const name = searchFields[0]['field'];
      const value = searchFields[0]['values'][0];
      const queryAndWhere = `${name} = :searchValue`;
      queryBuilder.andWhere(queryAndWhere);
      whereParams.searchValue = value;
    }

    if (orSearchFields && orSearchFields.length > 0) {
      const name = orSearchFields[0]['field'];
      const value = orSearchFields[0]['values'][0];
      const queryAndWhere = `${name} = :orSearchValue`;
      queryBuilder.andWhere(queryAndWhere);
      whereParams.orSearchValue = value;
    }

    queryBuilder.setParameters(whereParams);

    // ✅ PRIMERO: Obtener el conteo total SIN skip y take
    const countQueryBuilder = queryBuilder.clone();
    const totalCount = await countQueryBuilder.getCount();

    const data = await queryBuilder
      .skip(skip)
      .take(take)
      .orderBy('equipment.createdAt', 'DESC')
      .getMany();

    return {
      count: totalCount,
      items: data,
    };

    // return await Pagination.paginate(
    //   skip,
    //   take,
    //   searchFields,
    //   sortField,
    //   this.connection
    //     .getRepository(Equipment)
    //     .createQueryBuilder('equipment'),
    //   orSearchFields,
    //   select,
    //   reports,
    // );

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
  }

  async findOnePagination(
    paginate: PaginateDTO,
    legalPersonId?: string,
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

    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.currentSituation', 'currentSituation')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.country', 'country')
      .leftJoinAndSelect('classifier.machineryType', 'machineryType')
      .leftJoinAndSelect('equipment.province', 'province')
      .leftJoinAndSelect('equipment.equipmentBattery', 'equipmentBattery')
      .leftJoinAndSelect('equipment.equipmentEngine', 'equipmentEngine')
      .leftJoinAndSelect('equipmentEngine.engineType', 'engineType')
      .leftJoinAndSelect('equipmentEngine.uom', 'uom')
      .leftJoinAndSelect('equipment.equipmentWheel', 'equipmentWheel')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .leftJoinAndSelect('equipment.depreciation', 'depreciation')
      .leftJoinAndSelect('equipment.uomPF', 'uomPF')
      .leftJoinAndSelect('equipment.uomW', 'uomW')
      .leftJoinAndSelect('equipment.uomWG', 'uomWG')
      .where('equipment.isDecommissioned = :isDecommissioned', {
        isDecommissioned: false,
      });

    const whereParams: any = {};

    if (legalPersonId) {
      const legalPersonIds = await this.getLegalPersonIdsFromStructureHierarchy(
        legalPersonId,
      );

      queryBuilder.andWhere('legalPerson.id IN (:...legalPersonIds)');
      whereParams.legalPersonIds = legalPersonIds;
    }

    if (searchFields.length > 0) {
      const name = searchFields[0]['field'];
      const value = searchFields[0]['values'][0];
      const queryAndWhere = `${name} = :searchValue`;
      queryBuilder.andWhere(queryAndWhere);
      whereParams.searchValue = value;
    }

    if (orSearchFields && orSearchFields.length > 0) {
      const name = orSearchFields[0]['field'];
      const value = orSearchFields[0]['values'][0];
      const queryAndWhere = `${name} = :orSearchValue`;
      queryBuilder.andWhere(queryAndWhere);
      whereParams.orSearchValue = value;
    }

    queryBuilder.setParameters(whereParams);

    const data = await queryBuilder
      .skip(skip)
      .take(take)
      .orderBy('equipment.createdAt', 'DESC')
      .getMany();

    return {
      count: data.length,
      items: data,
    };

    // return await Pagination.paginate(
    //   skip,
    //   take,
    //   searchFields,
    //   sortField,
    //   this.connection
    //     .getRepository(Equipment)
    //     .createQueryBuilder('equipment'),
    //   orSearchFields,
    //   select,
    //   reports,
    // );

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
  }

  async findAllEquipmentIdsByLegalPersonIds(
    legalPersonIds?: string[],
  ): Promise<string[]> {
    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.equipmentEngine', 'equipmentEngine')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .leftJoinAndSelect('legalPerson.structure', 'structure');

    if (legalPersonIds && legalPersonIds.length > 0) {
      queryBuilder.where('equipment.legalPerson.id IN (:...ids)', {
        ids: legalPersonIds,
      });
    }

    try {
      const result: Equipment[] = await queryBuilder.getMany();

      const ids: string[] = [];
      for (let i = 0; i < result.length; i++) {
        ids.push(result[i].id);
      }
      return ids;
    } catch (e) {
      throw new InternalServerErrorException(
        'Ha fallado el recuperar equipos con motor sin número de serie.',
      );
    }
  }

  async findAllWithEmptyEngineSerialNumber(
    filter?: IEquipmentFilterInterface,
    legalPersonIds?: string[],
  ) {
    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.equipmentEngine', 'equipmentEngine')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('equipment.currentSituation', 'currentSituation')
      .leftJoinAndSelect('equipment.province', 'province')
      .leftJoinAndSelect('province.country', 'country');

    console.log('antes de entrar...');
    if (legalPersonIds && legalPersonIds.length > 0) {
      console.log('entro aqui');
      queryBuilder.where('equipment.legalPerson.id IN (:...ids)', {
        ids: legalPersonIds,
      });
    }

    if (
      filter &&
      filter.equipmentEngine &&
      filter.equipmentEngine.serialNumber !== undefined
    ) {
      queryBuilder.leftJoinAndSelect('equipment.equipmentEngine', 'engine');

      if (
        filter.equipmentEngine.serialNumber === null ||
        filter.equipmentEngine.serialNumber === ''
      ) {
        queryBuilder.where(
          'engine.serialNumber IS NULL OR engine.serialNumber = :emptyString',
          { emptyString: '' },
        );
      } else {
        queryBuilder.where('engine.serialNumber = :serialNumber', {
          serialNumber: filter.equipmentEngine.serialNumber,
        });
      }
    }

    try {
      const result = await queryBuilder.getMany();
      return result;
    } catch (e) {
      throw new InternalServerErrorException(
        'Ha fallado el recuperar equipos con motor sin número de serie.',
      );
    }
  }

  //Report406
  async findAllByEquipmentType(legalPersonIds?: string[]) {
    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.country', 'country')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.currentSituation', 'currentSituation')
      .leftJoinAndSelect('equipment.depreciation', 'depreciation')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson');

    if (legalPersonIds && legalPersonIds.length > 0) {
      queryBuilder.where('legalPerson.id IN (:...ids)', {
        ids: legalPersonIds,
      });
    }

    try {
      const result = await queryBuilder.getMany();
      console.log('Result: ', result);
      return result;
    } catch (e) {
      console.error('Error in findAllByEquipmentType:', e);
      throw new InternalServerErrorException(
        'Ha fallado el recuperar equipos por su tipo de equipo.',
      );
    }
  }

  //Report-Equipments WithRepeated Inventary Number
  async findAllEquipmentsWithRepeatedInventoryNumber(
    legalPersonIds?: string[],
  ) {
    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson');

    if (legalPersonIds && legalPersonIds.length > 0) {
      queryBuilder.where('legalPerson.id IN (:...ids)', {
        ids: legalPersonIds,
      });
    }

    try {
      const result = await queryBuilder.getMany();
      console.log('Result: ', result);
      return result;
    } catch (e) {
      console.error('Error in findAllByEquipmentType:', e);
      throw new InternalServerErrorException(
        'Ha fallado el recuperar equipos por su tipo de equipo.',
      );
    }
  }

  //Report415
  async findAllEquipmentsReport415(legalPersonIds?: string[]) {
    const queryBuilder = this.connection
      .getRepository(Equipment)
      .createQueryBuilder('equipment')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('classifier.equipmentType', 'equipmentType')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .leftJoinAndSelect('classifier.country', 'country')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.depreciation', 'depreciation')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson');

    if (legalPersonIds && legalPersonIds.length > 0) {
      queryBuilder.where('legalPerson.id IN (:...ids)', {
        ids: legalPersonIds,
      });
    }

    try {
      const result = await queryBuilder.getMany();
      console.log('Result: ', result);
      return result;
    } catch (e) {
      console.error('Error in findAllByEquipmentType:', e);
      throw new InternalServerErrorException(
        'Ha fallado el recuperar equipos por su tipo de equipo.',
      );
    }
  }

  async findOne(id: string): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Equipment).findOneOrFail({
        where: {
          id: id,
        },
        relations: [
          'classifier',
          'classifier.equipmentType',
          'classifier.model',
          'classifier.brand',
          'classifier.machineryType',
          'classifier.country',
          'legalPerson',
          'currentSituation',
        ],
      });
    });
  }

  async findOneById(id: string) {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Equipment).findOneOrFail({
        where: {
          id: id,
        },
        relations: [
          'classifier',
          'classifier.equipmentType',
          'classifier.model',
          'classifier.brand',
          'classifier.country',
          'classifier.machineryType',
          'currentSituation',
          'technicalState',
          'province',
          'depreciation',
          'legalPerson',
          'equipmentEngine',
          'equipmentEngine.engineType',
          'equipmentWheel',
          'equipmentBattery',
        ],
      });
    });
  }

  /**
   * Creates a Equipment Classifier entities
   * @param createEquipment
   * @param equipmentWheel
   * @param equipmentBattery
   * @param equipmentEngine
   */
  async createEquipment(
    createEquipment: CreateEquipmentInput,
    equipmentWheel: CreateEquipmentWheelInput[],
    equipmentBattery: CreateEquipmentBatteryInput[],
    equipmentEngine: CreateEquipmentEngineInput[],
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipment = await transactionManager
        .getRepository(Equipment)
        .save(createEquipment);

      for (const dat of equipmentWheel) {
        await this.wheelService.create(dat, equipment, transactionManager);
      }

      for (const dat of equipmentBattery) {
        await this.batteryService.create(dat, equipment, transactionManager);
      }

      for (const dat of equipmentEngine) {
        await this.engineService.create(dat, equipment, transactionManager);
      }

      // Sincronizar aibalan con los equipos nuevos.
      const data = {
        entity: equipment,
      };
      await syncEquipment(data, EquipmentOperation.NEW);

      return equipment;
    });
  }

  async updateEquipment(
    updateEquipment: UpdateEquipmentInput,
    equipmentWheel: CreateEquipmentWheelInput[],
    equipmentBattery: CreateEquipmentBatteryInput[],
    equipmentEngine: CreateEquipmentEngineInput[],
  ): Promise<Equipment> {
    console.log('Datos a actualizar: ', updateEquipment);

    return await this.connection.transaction(async (transactionManager) => {
      // const equipmentOnDB = await transactionManager
      //   .getRepository(Equipment)
      //   .findOneOrFail({
      //     where: {
      //       id: updateEquipment.id,
      //     },
      //     relations: [
      //       'depreciation',
      //       'equipmentWheel',
      //       'equipmentBattery',
      //       'equipmentEngine',
      //     ],
      //   });

      // reasign(updateEquipment, equipmentOnDB, ['id']);

      // // Delete OLD content
      // equipmentOnDB.equipmentWheel.length > 0 &&
      //   (await this.wheelService.remove(
      //     [...equipmentOnDB.equipmentWheel.map((data) => data.id)],
      //     transactionManager,
      //   ));
      // equipmentOnDB.equipmentBattery.length > 0 &&
      //   (await this.batteryService.remove(
      //     [...equipmentOnDB.equipmentBattery.map((data) => data.id)],
      //     transactionManager,
      //   ));
      // equipmentOnDB.equipmentEngine.length > 0 &&
      //   (await this.engineService.remove(
      //     [...equipmentOnDB.equipmentEngine.map((data) => data.id)],
      //     transactionManager,
      //   ));

      // const data = {
      //   entity: equipmentOnDB,
      // };
      // await syncEquipment(data, EquipmentOperation.UPDATE);

      // return await transactionManager.getRepository(Equipment).save({
      //   ...equipmentOnDB,
      //   equipmentWheel: equipmentWheel,
      //   equipmentBattery: equipmentBattery,
      //   equipmentEngine: equipmentEngine,
      // });

      // 1. Actualizar solo los campos básicos del equipo primero
      const equipmentRepo = transactionManager.getRepository(Equipment);

      await equipmentRepo.update(updateEquipment.id, {
        ...updateEquipment,
        // Excluir relaciones
        equipmentWheel: undefined,
        equipmentBattery: undefined,
        equipmentEngine: undefined,
        depreciation: undefined,
      });

      // 2. Eliminar relaciones existentes
      await transactionManager.delete(EquipmentWheel, {
        equipment: { id: updateEquipment.id },
      });
      await transactionManager.delete(EquipmentBattery, {
        equipment: { id: updateEquipment.id },
      });
      await transactionManager.delete(EquipmentEngine, {
        equipment: { id: updateEquipment.id },
      });

      // 3. Crear nuevas relaciones
      const newWheels = equipmentWheel.map((wheel) =>
        equipmentRepo.manager.getRepository(EquipmentWheel).create({
          ...wheel,
          equipment: { id: updateEquipment.id } as Equipment,
        }),
      );

      const newBatteries = equipmentBattery.map((battery) =>
        equipmentRepo.manager.getRepository(EquipmentBattery).create({
          ...battery,
          equipment: { id: updateEquipment.id } as Equipment,
        }),
      );

      const newEngines = equipmentEngine.map((engine) =>
        equipmentRepo.manager.getRepository(EquipmentEngine).create({
          ...engine,
          equipment: { id: updateEquipment.id } as Equipment,
        }),
      );

      await transactionManager.save(EquipmentWheel, newWheels);
      await transactionManager.save(EquipmentBattery, newBatteries);
      await transactionManager.save(EquipmentEngine, newEngines);

      // 4. Recuperar el equipo actualizado con relaciones
      const updatedEquipment = await equipmentRepo.findOneOrFail({
        where: { id: updateEquipment.id },
        relations: [
          'equipmentWheel',
          'equipmentBattery',
          'equipmentEngine',
          'depreciation',
        ],
      });

      return updatedEquipment;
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

    const data = {
      entity: leftId,
    };
    await syncEquipment(data, EquipmentOperation.DELETE);
    return true;
  }

  private async getLegalPersonIdsFromStructureHierarchy(
    legalPersonId: string,
  ): Promise<string[]> {
    try {
      const query = `
        WITH RECURSIVE structure_hierarchy AS (
          SELECT s.id, s.parent_id, s.legal_person_id
          FROM structure s
          WHERE s.legal_person_id = $1
          
          UNION ALL
          
          SELECT child.id, child.parent_id, child.legal_person_id
          FROM structure child
          INNER JOIN structure_hierarchy parent ON child.parent_id = parent.id
        )
        SELECT DISTINCT legal_person_id FROM structure_hierarchy
        WHERE legal_person_id IS NOT NULL
      `;

      const result = await this.connection.query(query, [legalPersonId]);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      return result.map((row: any) => row.legal_person_id);
    } catch (error) {
      // Fallback: método iterativo
      return await this.getLegalPersonIdsIterative(legalPersonId);
    }
  }

  private async getLegalPersonIdsIterative(
    legalPersonId: string,
  ): Promise<string[]> {
    const allIds: string[] = [legalPersonId];

    // Primero obtenemos el structure asociado
    const structure = await this.connection
      .getRepository(Structure)
      .createQueryBuilder('structure')
      .where('structure.legalPersonId = :legalPersonId', { legalPersonId })
      .getOne();

    if (!structure) {
      return allIds;
    }

    const processStructure = async (structureId: string): Promise<void> => {
      const children = await this.connection
        .getRepository(Structure)
        .createQueryBuilder('structure')
        .leftJoinAndSelect('structure.legalPerson', 'legalPerson')
        .where('structure.parentId = :parentId', { parentId: structureId })
        .getMany();

      for (const child of children) {
        if (child.legalPerson && !allIds.includes(child.legalPerson.id)) {
          allIds.push(child.legalPerson.id);
          await processStructure(child.id);
        }
      }
    };

    await processStructure(structure.id);
    return allIds;
  }
}
