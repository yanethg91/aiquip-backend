import { Inject, Injectable } from '@nestjs/common';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource, Repository } from 'typeorm';
import { DepreciationPaginationDtoOut } from './dto/pagination-equipment.dto';
import { Depreciation } from './entities/depreciation.entity';
import { UpdateDepreciationInput } from './dto/update-depreciation.input';
import { Equipment } from '../equipment/entities/equipment.entity';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class DepreciationService extends CrudServiceBase<Depreciation> {
  public equipmentRepository: Repository<Equipment>;

  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Depreciation));
    this.equipmentRepository = connection.getRepository(Equipment);
  }

  @Cron(CronExpression.EVERY_10_MINUTES, { name: 'daily-depreciation' })
  async handleDailyCronTask(): Promise<boolean> {
    console.log('Ejecutando depreciación cada 10 minutos ...');
    await this.automaticEquipmentDepreciation();
    return true;
  }

  // @Cron('0 0 0 1 1 *', { name: 'annual-depreciation' })
  // async handleAnnualDepreciations() {
  //   await this.automaticEquipmentDepreciation();
  // }

  @Cron('0 0 0 1 * *', { name: 'monthly-depreciation' })
  async handleMonthlyDepreciations() {
    await this.automaticEquipmentDepreciation();
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<DepreciationPaginationDtoOut> {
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
        .getRepository(Depreciation)
        .createQueryBuilder('depreciation'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Depreciation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Depreciation)
        .findOneOrFail({
          where: {
            id: id,
          },
          relations: ['Depreciation'],
        });
    });
  }

  /**
   * Creates a Doc Mincon entities
   * @param createDepreciation
   */
  async createDepreciation(
    createDepreciation: CreateDepreciationInput,
  ): Promise<boolean> {
    const {
      bookValue,
      residualValue,
      equipmentId,
      initialValue,
      rateDepreciation,
      accumulatedDepreciation,
    } = createDepreciation;
    const depreciation: Depreciation = new Depreciation();
    depreciation.accumulatedDepreciation = accumulatedDepreciation;
    depreciation.rateDepreciation = rateDepreciation;
    depreciation.initialValue = initialValue;
    depreciation.residualValue = residualValue;
    depreciation.bookValue = bookValue;

    if (equipmentId) {
      depreciation.equipmentId = equipmentId;
      const equipment: Equipment = await this.equipmentRepository.findOne({
        where: { id: equipmentId },
      });
      if (equipment) {
        if (!equipment.depreciation) {
          equipment.depreciation = [];
        }
        depreciation.equipment = equipment;
        depreciation.residualValue <= 0
          ? (equipment.isBlocked = true)
          : (equipment.isBlocked = false);
        equipment.depreciation.push(depreciation);

        await this.equipmentRepository.save(equipment);
      }
    }

    return await this.connection.transaction(async (transactionManager) => {
      await transactionManager.getRepository(Depreciation).save(depreciation);
      return true;
    });
  }

  async updateDepreciation(
    updateDepreciationInput: UpdateDepreciationInput,
  ): Promise<boolean> {
    const {
      id,
      rateDepreciation,
      accumulatedDepreciation,
      equipmentId,
      initialValue,
      residualValue,
      bookValue,
    } = updateDepreciationInput;
    const result: Depreciation = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager
          .getRepository(Depreciation)
          .findOneOrFail({ where: { id: id }, relations: ['equipment'] });
      },
    );

    if (result) {
      result.rateDepreciation = rateDepreciation;
      result.accumulatedDepreciation = accumulatedDepreciation;
      result.initialValue = initialValue;
      result.residualValue = residualValue;
      result.bookValue = bookValue;
      result.equipment.isBlocked = false;

      await this.equipmentRepository.save(result.equipment);
      await this.connection.transaction(async (manager) => {
        await manager.getRepository(Depreciation).save(result);
      });
    }
    // return await this.connection.transaction(async (transactionManager) => {
    //   await transactionManager.getRepository(Depreciation).save(result);
    //   return true;
    // });

    return true;

    // return await this.connection.transaction(async (transactionManager) => {
    //   const depreciation = await transactionManager
    //     .getRepository(Depreciation)
    //     .findOneOrFail({
    //       where: {
    //         id: updateDepreciationInput.id,
    //       },
    //     });
    //   if (depreciation.residualValue > 0) {
    //     const equipment = await transactionManager
    //       .getRepository(Equipment)
    //       .findOneOrFail({
    //         where: {
    //           id: depreciation.equipmentId,
    //         },
    //       });
    //     equipment.isBlocked = false;
    //   }
    //   reasign(updateDepreciationInput, depreciation, ['id']);
    // });
  }

  async findByEquipmentId(equipmentId: string) {
    return await this.connection.transaction(async (transactionManager) => {
      return transactionManager.getRepository(Depreciation).findOneOrFail({
        where: {
          equipmentId: equipmentId,
        },
      });
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Depreciation[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Depreciation)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  private async updateAutomaticEquipmentDepreciation(
    id: string,
  ): Promise<void> {
    const depreciation: Depreciation = await this.connection.transaction(
      async (transactionManager) => {
        return transactionManager
          .getRepository(Depreciation)
          .findOne({ where: { id: id }, relations: ['equipment'] });
      },
    );

    const depreciationRate = depreciation.rateDepreciation / 12;
    const accumulatedDepreciation =
      depreciation.accumulatedDepreciation +
      (depreciation.bookValue + depreciationRate);
    const residualValue = depreciation.bookValue - accumulatedDepreciation;
    depreciation.residualValue = residualValue > 0 ? residualValue : 0;

    await this.connection.transaction(async (transactionManager) => {
      await transactionManager.getRepository(Depreciation).save(depreciation);
    });

    if (depreciation.residualValue == 0) {
      depreciation.equipment.isBlocked = true;
    } else {
      depreciation.equipment.isBlocked = false;
    }
    await this.equipmentRepository.save(depreciation.equipment);
  }

  private async automaticEquipmentDepreciation(): Promise<void> {
    const depreciations: Depreciation[] = await this.connection.transaction(
      async (transactionManager) => {
        return transactionManager.getRepository(Depreciation).find({
          relations: ['equipment'],
        });
      },
    );

    if (depreciations || depreciations.length > 0) {
      for (const depreciation of depreciations) {
        const equipment: Equipment = await this.equipmentRepository.findOne({
          where: { id: depreciation.equipmentId },
        });

        if (equipment && equipment.isBlocked == false) {
          if (depreciation.residualValue > 0) {
            const accumulatedDepreciation = 0;
            const residualValue =
              depreciation.bookValue - accumulatedDepreciation;

            depreciation.residualValue = residualValue > 0 ? residualValue : 0;

            if (residualValue <= 0) {
              equipment.isBlocked = true;
              depreciation.accumulatedDepreciation = depreciation.bookValue;
            } else {
              equipment.isBlocked = false;
            }

            await this.connection.transaction(async (transactionManager) => {
              await transactionManager
                .getRepository(Depreciation)
                .save(depreciation);
            });

            await this.equipmentRepository.save(equipment);
          }
        }
      }
    }
  }
}
