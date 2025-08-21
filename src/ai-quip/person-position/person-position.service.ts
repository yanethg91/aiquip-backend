import { PaginateDTO, Pagination } from '@ai-package/nest-common';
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
import { Structure } from '../structure/entities/structure.entity';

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

  async findAllPaginationWithDescendants(
    paginate: PaginateDTO,
    legalPersonId: string,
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

    const legalPersonIds = await this.getLegalPersonIdsFromStructureHierarchy(
      legalPersonId,
    );

    const queryBuilder = this.connection
      .getRepository(PersonPosition)
      .createQueryBuilder('personPosition')
      .leftJoinAndSelect('personPosition.legalPerson', 'legalPerson')
      .where('legalPerson.id IN (:...legalPersonIds)', { legalPersonIds });

    const data = await queryBuilder
      .skip(skip)
      .take(take)
      .orderBy('personPosition.createdAt', 'DESC')
      .getMany();

    console.log('Resultados antes del paginate: ', data.length);
    return {
      count: data.length,
      items: data,
    };

    // const result = await Pagination.paginate(
    //   skip,
    //   take,
    //   searchFields,
    //   sortField,
    //   queryBuilder,
    //   orSearchFields,
    //   select,
    //   reports,
    // );

    // console.log('Total resultados:', result.count);
    // return result;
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
