import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { CreatePersonPositionInput } from './dto/create-person-position.input';
import { PersonPositionPaginationDtoOut } from './dto/pagination-person-position.dto';
import { UpdatePersonPositionInput } from './dto/update-person-position.input';
import { PersonPosition } from './entities/person-position.entity';
import { ValidatorsCustom } from '../../common/validators/validators.custom';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { DuplicatePersonPositionException } from '../../common/error-handler/duplicate-person-position.error';

@Injectable()
export class PersonPositionService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<PersonPositionPaginationDtoOut> {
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
        .getRepository(PersonPosition)
        .createQueryBuilder('personPosition')
        .leftJoinAndSelect('personPosition.legalPerson', 'legalPerson'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<PersonPosition> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(PersonPosition)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createPersonPosition(
    createPersonPosition: CreatePersonPositionInput,
  ): Promise<PersonPosition> {
    return await this.connection.transaction(async (transactionManager) => {
      const personPositionRepo =
        transactionManager.getRepository(PersonPosition);
      const legalPersonRepo = transactionManager.getRepository(LegalPerson);

      // 1. Buscar el LegalPerson correspondiente
      const legalPerson = await legalPersonRepo.findOneOrFail({
        where: { id: createPersonPosition.legalPersonId },
      });

      // 2. Validar si ya existe una PersonPosition con el mismo nombre en el mismo LegalPerson
      const existingPersonPosition = await personPositionRepo.findOne({
        where: {
          name: createPersonPosition.name,
          legalPerson: { id: legalPerson.id },
        },
      });

      if (existingPersonPosition) {
        throw new DuplicatePersonPositionException(
          createPersonPosition.name,
          createPersonPosition.position,
          legalPerson.name,
        );
      }

      // 3. Crear la nueva PersonPosition
      const newPersonPosition = personPositionRepo.create({
        name: createPersonPosition.name,
        position: createPersonPosition.position,
        legalPerson: legalPerson,
      });

      return await personPositionRepo.save(newPersonPosition);
    });
  }

  async updatePersonPosition(
    updatePersonPosition: UpdatePersonPositionInput,
  ): Promise<PersonPosition> {
    return await this.connection.transaction(async (transactionManager) => {
      const personPositionRepo =
        transactionManager.getRepository(PersonPosition);
      const legalPersonRepo = transactionManager.getRepository(LegalPerson);

      // 1. Buscar la PersonPosition existente
      const personPosition = await personPositionRepo.findOneOrFail({
        where: { id: updatePersonPosition.id },
        relations: ['legalPerson'],
      });

      // 2. Determinar el LegalPerson objetivo (puede ser el mismo o uno nuevo)
      let targetLegalPerson = personPosition.legalPerson;
      if (
        updatePersonPosition.legalPersonId !== personPosition.legalPerson?.id
      ) {
        targetLegalPerson = await legalPersonRepo.findOneOrFail({
          where: { id: updatePersonPosition.legalPersonId },
        });
      }

      // 3. Validar duplicado (excluyendo la entidad actual)
      const existingPersonPosition = await personPositionRepo.findOne({
        where: {
          name: updatePersonPosition.name,
          legalPerson: { id: targetLegalPerson.id },
        },
      });

      if (
        existingPersonPosition &&
        existingPersonPosition.id !== updatePersonPosition.id
      ) {
        throw new DuplicatePersonPositionException(
          updatePersonPosition.name,
          updatePersonPosition.position,
          targetLegalPerson.name,
        );
      }

      // 4. Actualizar campos
      personPosition.name = updatePersonPosition.name;
      personPosition.position = updatePersonPosition.position;
      personPosition.legalPerson = targetLegalPerson;

      return await personPositionRepo.save(personPosition);
    });
  }

  async remove(ids: string[], legalPersonId: string): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    try {
      return await this.connection.transaction(async (transactionManager) => {
        const repo = transactionManager.getRepository(PersonPosition);

        // 1. Verificar y eliminar en una sola operación
        const deleteResult = await repo
          .createQueryBuilder()
          .delete()
          .from(PersonPosition)
          .where('id IN (:...ids)', { ids })
          .andWhere('legalPersonId = :legalPersonId', {
            legalPersonId,
          })
          .execute();

        // 2. Verificar si se eliminaron todos los elementos solicitados
        if (deleteResult.affected < ids.length) {
          const deletedCount = deleteResult.affected;
          const notDeletedCount = ids.length - deletedCount;

          throw new CantDeleteAllElements(
            `Solo se eliminaron ${deletedCount} de ${ids.length} elemento(s). ` +
              `${notDeletedCount} no pertenecen a la entidad especificada o no existen.`,
          );
        }

        return true;
      });
    } catch (error) {
      if (error instanceof CantDeleteAllElements) {
        throw error;
      }
      throw new CantDeleteAllElements(
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `Error del servidor al borrar: ${error.message}`,
      );
    }
  }
}
