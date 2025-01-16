import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
  reasign,
} from '@ai-package/nest-common';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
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
import { RequestsForTransfersDowngrades } from '../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import {
  RequestsForTechnicalDowngrades
} from "../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity";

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
          'equipmentWheel',
          'equipmentBattery',
        ],
      });
    });
  }

  /**
   * Creates a Equipment Classifier entity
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

      return equipment;
    });
  }

  async updateEquipment(
    updateEquipment: UpdateEquipmentInput,
    equipmentWheel: CreateEquipmentWheelInput[],
    equipmentBattery: CreateEquipmentBatteryInput[],
    equipmentEngine: CreateEquipmentEngineInput[],
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentOnDB = await transactionManager
        .getRepository(Equipment)
        .findOneOrFail({
          where: {
            id: updateEquipment.id,
          },
          loadRelationIds: true,
        });

      reasign(updateEquipment, equipmentOnDB, ['id']);

      // Delete OLD content
      equipmentOnDB.equipmentWheel.length > 0 &&
        (await this.wheelService.remove(
          [...equipmentOnDB.equipmentWheel.map((data) => data.id)],
          transactionManager,
        ));
      equipmentOnDB.equipmentBattery.length > 0 &&
        (await this.batteryService.remove(
          [...equipmentOnDB.equipmentBattery.map((data) => data.id)],
          transactionManager,
        ));
      equipmentOnDB.equipmentEngine.length > 0 &&
        (await this.engineService.remove(
          [...equipmentOnDB.equipmentEngine.map((data) => data.id)],
          transactionManager,
        ));

      return await transactionManager.getRepository(Equipment).save({
        ...equipmentOnDB,
        equipmentWheel: equipmentWheel,
        equipmentBattery: equipmentBattery,
        equipmentEngine: equipmentEngine,
      });
    });
  }

  //UpdateRequestForTransferID
  async updateRequestForTransferDowngrade(
    equipmentID: string,
    downgradeRequestId: string,
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      //FindingTheEquipment
      const equipmentOnDB = await transactionManager
        .getRepository(Equipment)
        .findOneOrFail({ where: { id: equipmentID }, loadRelationIds: true });

      //FindingTheRequestForTransfer
      const downgradeRequest = await transactionManager
        .getRepository(RequestsForTransfersDowngrades)
        .findOneOrFail({ where: { id: downgradeRequestId } });
      equipmentOnDB.transferDowngradeRequest = downgradeRequest;
      return await transactionManager
        .getRepository(Equipment)
        .save(equipmentOnDB);
    });
  }

  //UpdateRequestTechnicalDowngradeID
  async updateRequestTechnicalDowngrade(
    equipmentID: string,
    downgradeRequestId: string,
  ): Promise<Equipment> {
    return await this.connection.transaction(async (transactionManager) => {
      //FindingTheEquipment
      const equipmentOnDB = await transactionManager
        .getRepository(Equipment)
        .findOneOrFail({ where: { id: equipmentID }, loadRelationIds: true });

      //FindingTheRequestForTransfer
      const downgradeRequest = await transactionManager
        .getRepository(RequestsForTechnicalDowngrades)
        .findOneOrFail({ where: { id: downgradeRequestId } });
      equipmentOnDB.technicalDowngradeRequest = downgradeRequest;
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
