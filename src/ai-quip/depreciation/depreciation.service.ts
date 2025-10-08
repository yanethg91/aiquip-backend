import { Inject, Injectable } from '@nestjs/common';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource, MoreThan, Repository } from 'typeorm';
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
  async handleMonthlyDepreciations(): Promise<void> {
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
      const equipment: Equipment = result.equipment;

      result.rateDepreciation = rateDepreciation;
      result.initialValue = initialValue;
      result.bookValue = bookValue;

      const multiplication = result.bookValue * result.rateDepreciation;
      const accumulatedDepreciation =
        result.accumulatedDepreciation + multiplication;
      result.accumulatedDepreciation = accumulatedDepreciation;

      const residualValue = result.bookValue - result.accumulatedDepreciation;
      result.residualValue = Math.max(0, residualValue);

      if (result.residualValue == 0) {
        equipment.isBlocked = true;
        result.accumulatedDepreciation = 0;
      }

      await this.connection.transaction(async (manager) => {
        await manager.getRepository(Depreciation).save(result);
        await manager.getRepository(Equipment).save(equipment);
      });
    }

    return true;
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

  async findByEquipmentId(equipmentId: string): Promise<Depreciation> {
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

  private async automaticEquipmentDepreciation(): Promise<void> {
    try {
      await this.connection.transaction(async (transactionManager) => {
        const depreciations: Depreciation[] = await transactionManager
          .getRepository(Depreciation)
          .find({
            relations: ['equipment'],
            where: { residualValue: MoreThan(0) },
          });

        if (!depreciations || depreciations.length === 0) {
          return;
        }

        for (const depreciation of depreciations) {
          const equipment = depreciation.equipment;
          if (!equipment || equipment.isBlocked) {
            continue;
          }

          const rateDepreciation = depreciation.rateDepreciation / 12 / 100;
          const multiplication = depreciation.bookValue * rateDepreciation;
          const accumulatedDepreciation =
            depreciation.accumulatedDepreciation + multiplication;
          depreciation.accumulatedDepreciation = accumulatedDepreciation;

          const residualValue =
            depreciation.bookValue - depreciation.accumulatedDepreciation;
          depreciation.residualValue = Math.max(0, residualValue);

          if (depreciation.residualValue == 0) {
            equipment.isBlocked = true;
            depreciation.accumulatedDepreciation = 0;
          }

          await transactionManager
            .getRepository(Depreciation)
            .save(depreciation);
          await transactionManager.save(Equipment, equipment);
        }
      });
    } catch (error) {
      console.error(
        'Error durante la depreciación automática de equipos:',
        error,
      );
      throw error; // Re-throw to allow calling code to handle it
    }
  }
}
