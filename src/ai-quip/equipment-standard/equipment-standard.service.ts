import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateEquipmentStandardInput } from './dto/create-equipment-standard.input';
import { UpdateEquipmentStandardInput } from './dto/update-equipment-standard.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { EquipmentStandardPaginationDtoOut } from './dto/pagination-equipment-standard.dto';
import { DataSource, Repository } from 'typeorm';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { Uom } from '../uom/entities/uom.entity';
import { EquipmentStandardSelectedEquipments } from './entities/equipment-standard-selected-equipments.entity';

@Injectable()
export class EquipmentStandardService extends CrudServiceBase<EquipmentStandard> {
  public equipmentStandardRepository: Repository<EquipmentStandard>;

  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentStandard));
    this.equipmentStandardRepository =
      connection.getRepository(EquipmentStandard);
  }

  async create(
    createEquipmentStandardInput: CreateEquipmentStandardInput,
  ): Promise<boolean> {
    const { code, capacity, uomId, operationDescription, selectedEquipments } =
      createEquipmentStandardInput;
    try {
      const result = await this.connection.transaction(
        async (transactionManager) => {
          const equipmentStandard = new EquipmentStandard();
          equipmentStandard.code = code;
          equipmentStandard.capacity = capacity;
          equipmentStandard.operationDescription = operationDescription;

          const uomEntity = await this.connection.transaction(
            async (transactionManager) => {
              return await transactionManager.getRepository(Uom).findOneOrFail({
                where: { id: uomId },
                relations: ['equipmentStandards'],
              });
            },
          );

          if (uomEntity) {
            equipmentStandard.uom = uomEntity;
          }

          const savedStandard = await transactionManager
            .getRepository(EquipmentStandard)
            .save(equipmentStandard);

          equipmentStandard.selectedEquipments = [];
          if (selectedEquipments || selectedEquipments.length > 0) {
            for (const eq of selectedEquipments) {
              const equipSelected: EquipmentStandardSelectedEquipments =
                new EquipmentStandardSelectedEquipments();
              equipSelected.equipmentId = eq.equipmentId;
              equipSelected.equipmentCode = eq.equipmentCode;
              equipSelected.equipmentType = eq.equipmentType;
              equipSelected.equipmentBrand = eq.equipmentBrand;
              equipSelected.equipmentModel = eq.equipmentModel;
              equipSelected.hourlyPerformanceStandardM2 =
                eq.hourlyPerformanceStandardM2;
              equipSelected.hourlyPerformanceStandardX =
                eq.hourlyPerformanceStandardX;
              equipSelected.hourlyTimeStandardM2 = eq.hourlyTimeStandardM2;
              equipSelected.hourlyTimeStandardX = eq.hourlyTimeStandardX;
              equipSelected.indexKm = eq.indexKm;
              equipSelected.indexM2 = eq.indexM2;
              equipSelected.equipmentStandard = savedStandard;

              equipmentStandard.selectedEquipments.push(equipSelected);
            }

            equipmentStandard.type =
              equipmentStandard.selectedEquipments[0].equipmentType;

            await transactionManager
              .getRepository(EquipmentStandardSelectedEquipments)
              .save(equipmentStandard.selectedEquipments);
            await transactionManager
              .getRepository(EquipmentStandard)
              .save(equipmentStandard);
            return true;
          }
        },
      );

      return result;
    } catch (e) {
      console.error('Error al crear norma:', e);
      return false;
    }
  }

  async existingCode(code: string, excludeId?: string): Promise<boolean> {
    try {
      // Usar el repositorio correctamente
      const queryBuilder = this.repository // ✅ Usar this.repository de CrudServiceBase
        .createQueryBuilder('equipmentStandard')
        .where('equipmentStandard.code = :code', { code });

      if (excludeId) {
        queryBuilder.andWhere('equipmentStandard.id != :excludeId', {
          excludeId,
        });
      }

      const count = await queryBuilder.getCount();
      return count > 0;
    } catch (error) {
      console.error('Error en existingCode:', error);
      return false;
    }
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EquipmentStandardPaginationDtoOut> {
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
        .getRepository(EquipmentStandard)
        .createQueryBuilder('equipmentStandard'),
      orSearchFields,
      select,
      reports,
    );
  }

  findAll() {
    return `This action returns all equipmentStandard`;
  }

  async findOne(id: string) {
    const equipmentStandard = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager
          .getRepository(EquipmentStandard)
          .findOneOrFail({
            where: { id: id },
            relations: ['uom', 'selectedEquipments'],
          });
      },
    );

    return equipmentStandard;
  }

  async findEquipmentStandardByIds(ids: string[]) {
    const equipmentStandards: EquipmentStandard[] = [];
    for (const id of ids) {
      const temp: EquipmentStandard = await this.findOne(id);
      if (temp) {
        equipmentStandards.push(temp);
      }
    }

    return equipmentStandards;
  }

  async findOneByOperationDescription(operationDesc: string) {
    const queryBuilder = this.connection
      .getRepository(EquipmentStandard)
      .createQueryBuilder('equipmentStandard')
      .where('equipmentStandard.operationDescription = :operation', {
        operation: operationDesc,
      });

    try {
      const result = await queryBuilder.getOne();
      return result;
    } catch (e) {
      console.log('Error al recuperar la norma de equipo: ', e);
      throw new InternalServerErrorException(
        'Ha fallado al recuperar la norma',
      );
    }
  }

  async update(
    id: string,
    updateEquipmentStandardInput: UpdateEquipmentStandardInput,
  ): Promise<boolean> {
    const { code, operationDescription, capacity, uomId, selectedEquipments } =
      updateEquipmentStandardInput;

    try {
      const result = await this.connection.transaction(
        async (transactionManager) => {
          // 1. Obtener la norma existente con sus relaciones
          const equipmentStandard = await transactionManager
            .getRepository(EquipmentStandard)
            .findOne({
              where: { id },
              relations: ['uom', 'selectedEquipments'],
            });

          if (!equipmentStandard) {
            throw new Error(`Norma con id ${id} no encontrada`);
          }

          // 2. Actualizar campos básicos
          equipmentStandard.code = code;
          equipmentStandard.capacity = capacity;
          equipmentStandard.operationDescription = operationDescription;

          // 3. Actualizar UOM
          const uomEntity = await transactionManager
            .getRepository(Uom)
            .findOne({
              where: { id: uomId },
            });

          if (!uomEntity) {
            throw new Error(`UOM con id ${uomId} no encontrada`);
          }
          equipmentStandard.uom = uomEntity;

          // 4. Guardar la norma actualizada (sin los equipos aún)
          await transactionManager
            .getRepository(EquipmentStandard)
            .save(equipmentStandard);

          // 5. Manejar los equipos seleccionados
          if (selectedEquipments && selectedEquipments.length > 0) {
            // Obtener los equipos existentes
            const existingEquipments =
              equipmentStandard.selectedEquipments || [];

            // Crear un Map con los IDs de los equipos nuevos para búsqueda rápida
            const newEquipmentMap = new Map(
              selectedEquipments.map((eq) => [eq.equipmentId, eq]),
            );

            // Eliminar equipos que ya no están en la nueva lista
            const equipmentsToRemove = existingEquipments.filter(
              (eq) => !newEquipmentMap.has(eq.equipmentId),
            );

            if (equipmentsToRemove.length > 0) {
              await transactionManager
                .getRepository(EquipmentStandardSelectedEquipments)
                .remove(equipmentsToRemove);
            }

            // Actualizar o crear equipos
            for (const eq of selectedEquipments) {
              const equipSelected = existingEquipments.find(
                (existing) => existing.equipmentId === eq.equipmentId,
              );

              if (equipSelected) {
                // Actualizar equipo existente
                equipSelected.equipmentId = eq.equipmentId;
                equipSelected.equipmentCode = eq.equipmentCode;
                equipSelected.equipmentType = eq.equipmentType;
                equipSelected.equipmentBrand = eq.equipmentBrand;
                equipSelected.equipmentModel = eq.equipmentModel;
                equipSelected.hourlyPerformanceStandardM2 =
                  eq.hourlyPerformanceStandardM2 || 0;
                equipSelected.hourlyPerformanceStandardX =
                  eq.hourlyPerformanceStandardX || 0;
                equipSelected.hourlyTimeStandardM2 =
                  eq.hourlyTimeStandardM2 || 0;
                equipSelected.hourlyTimeStandardX = eq.hourlyTimeStandardX || 0;
                equipSelected.indexKm = eq.indexKm || 0;
                equipSelected.indexM2 = eq.indexM2 || 0;

                // Guardar cambios
                await transactionManager
                  .getRepository(EquipmentStandardSelectedEquipments)
                  .save(equipSelected);
              } else {
                // Crear nuevo equipo
                const newEquipSelected =
                  new EquipmentStandardSelectedEquipments();
                newEquipSelected.equipmentId = eq.equipmentId;
                newEquipSelected.equipmentCode = eq.equipmentCode;
                newEquipSelected.equipmentType = eq.equipmentType;
                newEquipSelected.equipmentBrand = eq.equipmentBrand;
                newEquipSelected.equipmentModel = eq.equipmentModel;
                newEquipSelected.hourlyPerformanceStandardM2 =
                  eq.hourlyPerformanceStandardM2 || 0;
                newEquipSelected.hourlyPerformanceStandardX =
                  eq.hourlyPerformanceStandardX || 0;
                newEquipSelected.hourlyTimeStandardM2 =
                  eq.hourlyTimeStandardM2 || 0;
                newEquipSelected.hourlyTimeStandardX =
                  eq.hourlyTimeStandardX || 0;
                newEquipSelected.indexKm = eq.indexKm || 0;
                newEquipSelected.indexM2 = eq.indexM2 || 0;
                newEquipSelected.equipmentStandard = equipmentStandard;

                // Guardar nuevo equipo
                const savedEquip = await transactionManager
                  .getRepository(EquipmentStandardSelectedEquipments)
                  .save(newEquipSelected);

                // Agregar a la lista de equipos de la norma
                if (!equipmentStandard.selectedEquipments) {
                  equipmentStandard.selectedEquipments = [];
                }
                equipmentStandard.selectedEquipments.push(savedEquip);
              }
            }

            // Actualizar el tipo de la norma basado en el primer equipo
            if (selectedEquipments.length > 0) {
              equipmentStandard.type = selectedEquipments[0].equipmentType;
            }
          } else {
            // Si no vienen equipos, eliminar todos los existentes
            if (
              equipmentStandard.selectedEquipments &&
              equipmentStandard.selectedEquipments.length > 0
            ) {
              await transactionManager
                .getRepository(EquipmentStandardSelectedEquipments)
                .remove(equipmentStandard.selectedEquipments);
              equipmentStandard.selectedEquipments = [];
            }
          }

          // Guardar la norma con los equipos actualizados
          await transactionManager
            .getRepository(EquipmentStandard)
            .save(equipmentStandard);

          return true;
        },
      );

      return result;
    } catch (e) {
      console.error('Error al actualizar norma:', e);
      throw e; // Lanzar el error en lugar de retornar false para mejor depuración
    }
  }

  // equipment-standard.service.ts
  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    try {
      const result = await this.connection.transaction(
        async (transactionManager) => {
          // 1. Verificar que todas las normas existen
          const equipmentStandards = await transactionManager
            .getRepository(EquipmentStandard)
            .find({
              where: ids.map((id) => ({ id })),
              relations: ['selectedEquipments'],
            });

          if (equipmentStandards.length !== ids.length) {
            const foundIds = equipmentStandards.map((es) => es.id);
            const missingIds = ids.filter((id) => !foundIds.includes(id));
            throw new Error(`Normas no encontradas: ${missingIds.join(', ')}`);
          }

          // 2. Eliminar los equipos seleccionados primero (por la FK)
          for (const standard of equipmentStandards) {
            if (
              standard.selectedEquipments &&
              standard.selectedEquipments.length > 0
            ) {
              await transactionManager
                .getRepository(EquipmentStandardSelectedEquipments)
                .remove(standard.selectedEquipments);
            }
          }

          // 3. Eliminar las normas
          await transactionManager.getRepository(EquipmentStandard).delete(ids);

          return true;
        },
      );

      return result;
    } catch (error) {
      console.error('Error al eliminar normas:', error);
      return false;
    }
  }
}
