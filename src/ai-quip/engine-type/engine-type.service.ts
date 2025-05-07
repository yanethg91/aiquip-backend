import {
  AllowedOperation,
  CantDeleteAllElements,
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { CreateEngineTypeInput } from './dto/create-engine-type.input';
import { EngineTypePaginationDtoOut } from './dto/pagination-engine-type.dto';
import { UpdateEngineTypeInput } from './dto/update-engine-type.input';
import { EngineType } from './entities/engine-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { EngineTypeDto } from './dto/engine-type.dto';

@Injectable()
export class EngineTypeService extends CrudServiceBase<EngineType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EngineType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EngineTypePaginationDtoOut> {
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
        .getRepository(EngineType)
        .createQueryBuilder('enginetype'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(EngineType).findOneOrFail({
        where: {
          id: id,
        },
        relations: ['equipmenEngine'],
      });
    });
  }

  async createEngineType(
    createEngineType: CreateEngineTypeInput,
  ): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EngineType)
        .save(createEngineType);
    });
  }

  async updateEngineType(
    updateEngineType: UpdateEngineTypeInput,
  ): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      const enginetypeOnDB = await transactionManager
        .getRepository(EngineType)
        .findOneOrFail({
          where: {
            id: updateEngineType.id,
          },
        });

      reasign(updateEngineType, enginetypeOnDB, ['id']);

      return await transactionManager
        .getRepository(EngineType)
        .save(enginetypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    // Construcción de la consulta asegurando que engineType esté correctamente referenciado
    const queryBuilder = this.connection
      .getRepository(EngineType)
      .createQueryBuilder('engineType')
      .leftJoinAndSelect('engineType.engines', 'engines')
      .where('engineType.id IN (:...ids)', { ids });

    // Obtener los elementos con sus relaciones
    const leftId: EngineTypeDto[] = await queryBuilder.getMany();

    // Validación de datos después de la consulta
    if (!leftId || leftId.length === 0) {
      console.error('No se encontraron registros para eliminar.');
      throw new Error(
        'No se encontraron elementos con los IDs proporcionados.',
      );
    }

    let hasRelations = false;

    // Filtrar elementos que no tengan relaciones
    const idForDelete = leftId
      .filter((data) => {
        if (data.engines.length > 0) {
          hasRelations = true;
        }
        return data.engines.length < 1;
      })
      .map((data) => data.id);

    // Si todos los elementos tienen relaciones, abortar la eliminación
    if (idForDelete.length === 0) {
      console.error(
        'Todos los elementos tienen relaciones y no pueden eliminarse.',
      );
      throw new Error(
        'No se pueden eliminar elementos con relaciones activas.',
      );
    }

    try {
      // Ejecutar la eliminación dentro de una transacción
      await this.connection.transaction(async (transactionManager) => {
        await transactionManager.getRepository(EngineType).delete(idForDelete);
      });
    } catch (error) {
      console.error('Error al eliminar registros:', error);
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos. ${
          hasRelations ? 'Algunos elementos poseen relaciones' : ''
        }`,
      );
    }

    // Validación final de eliminación
    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements('Error del servidor al eliminar');
    }

    return true;
  }
}
