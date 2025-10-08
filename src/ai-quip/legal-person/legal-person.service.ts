import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import {
  DataSource,
  FindManyOptions,
  getRepository,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { LegalPerson } from './entities/legal-person.entity';
import {
  AllowedOperation,
  CrudServiceBase,
  PaginateDTO,
  PaginateOutDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { errorNotFoundElement } from '../config/errors/not-found-error';
import { InjectRepository } from '@nestjs/typeorm';
import { LegalPersonFindDto } from './dto/legal-person-find.dto';
import { parseDTO } from '../config/utils/algorithms';
import { LegalPersonForLicensesArgs } from './dto/legal-person-for-licenses.args';
import { LegalPersonLicenseDto } from './dto/legal-person-license.dto';
import { Structure } from '../structure/entities/structure.entity';
import { LegalPersonEquipmentCountModel } from './model/legal-person-equipment-count.model';
import { RequestsForTechnicalDowngrades } from '../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { RequestsForTransfersDowngrades } from '../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

@Injectable()
export class LegalPersonService extends CrudServiceBase<LegalPerson> {
  constructor(
    @Inject(DATA_CONNECTION)
    private connection: DataSource,
    @InjectRepository(LegalPerson)
    private readonly legalPersonRepository: Repository<LegalPerson>,
    @InjectRepository(Structure)
    private readonly structureRepository: Repository<Structure>,
  ) {
    super(connection.getRepository(LegalPerson));
  }

  // async findAllPagination(
  //   paginate: PaginateDTO,
  // ): Promise<LegalPersonPaginationDtoOut> {
  //   const {
  //     skip,
  //     take,
  //     searchFields,
  //     sortField,
  //     orSearchFields,
  //     select,
  //     reports,
  //   } = paginate;
  //   return await Pagination.paginate(
  //     skip,
  //     take,
  //     searchFields,
  //     sortField,
  //     this.connection
  //       .getRepository(LegalPerson)
  //       .createQueryBuilder('legalPerson'),
  //     orSearchFields,
  //     select,
  //     reports,
  //   );
  // }

  /**
   * List all enabled Legal people
   *
   * @param pagination
   */
  async findAll(pagination: PaginateDTO): Promise<PaginateOutDTO<LegalPerson>> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = this.legalPersonRepository
      .createQueryBuilder('legalPerson')
      .select('legalPerson');

    if (searchFields.length > 0) {
      if (searchFields[0]['field'] == 'name') {
        searchFields[0]['field'] = 'legalPerson.name';
      }
    }
    if (orSearchFields) {
      if (orSearchFields[0]['field'] == 'name') {
        orSearchFields[0]['field'] = 'legalPerson.name';
      }
    }

    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      query,
      orSearchFields,
      select,
      reports,
    );
  }

  async findAllExceptNation(
    pagination: PaginateDTO,
  ): Promise<PaginateOutDTO<LegalPerson>> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = this.legalPersonRepository
      .createQueryBuilder('legalPerson')
      .select('legalPerson')
      .where('legalPerson.id != :excludedId', {
        excludedId: 'd8f05d50-f31d-401e-abc4-b8c4e572845e',
      });

    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      query,
      orSearchFields,
      select,
      reports,
    );
  }

  async find(filters: FindManyOptions<LegalPerson>) {
    return await this.legalPersonRepository.findAndCount(filters);
  }

  async findOne(
    legalPersonFindDto: LegalPersonFindDto,
    relationships?: string[],
  ): Promise<LegalPerson> {
    const where = parseDTO(legalPersonFindDto);
    const legalPerson = await this.legalPersonRepository.findOne({
      where,
      relations: relationships,
    });
    if (!legalPerson) {
      errorNotFoundElement('legalPerson');
    }
    return legalPerson;
  }

  async findOneById(id: string): Promise<LegalPerson | null> {
    return (
      (await this.legalPersonRepository.findOne({
        where: { id },
        relations: ['municipality', 'municipality.province'], // Asegura que se cargue la relación
      })) ?? null
    );
  }

  async createLegalPerson(
    createLegalPerson: CreateLegalPersonInput,
  ): Promise<LegalPerson> {
    try {
      let legalParent: LegalPerson = undefined;

      if (createLegalPerson.legalParent) {
        legalParent = await this.connection
          .getRepository(LegalPerson)
          .findOneOrFail({
            where: {
              id: (createLegalPerson.legalParent as { id: string }).id,
            },
          });
      }
      return await this.connection.transaction(async (transactionManager) => {
        if (legalParent) {
          createLegalPerson.legalParent = legalParent;
        }

        return await transactionManager
          .getRepository(LegalPerson)
          .save(createLegalPerson);
      });
    } catch (e) {
      throw new HttpException(
        'There was an error creating the legal person',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: LegalPerson[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, [
      'attendedByChildren',
      'legalChildren',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(LegalPerson)
      .softDelete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
  }

  /**
   * List all enabled and disabled Legal people
   *
   * @param pagination
   */
  async findAllWithDeleted(
    pagination: PaginateDTO,
  ): Promise<PaginateOutDTO<LegalPerson>> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = getRepository(LegalPerson)
      .createQueryBuilder('legalPerson')
      .select('legalPerson')
      .withDeleted();
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      query,
      orSearchFields,
      select,
      reports,
    );
  }

  /**
   * Find one legal person amount the active and deleted records on database.
   *
   * @param pagination filters
   */
  async findOneWithDeleted(pagination: PaginateDTO): Promise<LegalPerson> {
    const { items, count } = await this.findAllWithDeleted(pagination);
    const legalPerson = count > 0 ? items[0] : null;
    if (!legalPerson) {
      errorNotFoundElement('legalPerson');
    }
    return legalPerson;
  }

  async findLegalPersonBranch(legalPersonId: string): Promise<LegalPerson[]> {
    const legalPersonBranch: LegalPerson[] = [];
    let legalPersonData = await this.findLegalPersonForSync(legalPersonId);
    while (legalPersonData && legalPersonData.structure.parent) {
      legalPersonBranch.push(legalPersonData);
      legalPersonData = await this.findLegalPersonForSync(
        legalPersonData.structure.parent.legalPersonId,
      );
    }
    if (legalPersonData.structure.parent == null) {
      legalPersonBranch.push(legalPersonData);
    }
    return legalPersonBranch;
  }

  async findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
    legalPersonId: string,
    requestType: string,
    pagination: PaginateDTO,
  ): Promise<PaginateOutDTO<any>> {
    const branch: LegalPerson[] =
      await this.findLegalPersonFullChildrenWithEquipments(legalPersonId);

    const branchIds: string[] = [];
    for (const item of branch) {
      branchIds.push(item.id);
    }

    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;

    let query: SelectQueryBuilder<any>;
    if (requestType === 'bajas') {
      // Bajas aprobadas
      query = this.connection
        .getRepository(RequestsForTechnicalDowngrades)
        .createQueryBuilder('requestsForTechnicalDowngrades')
        .leftJoinAndSelect(
          'requestsForTechnicalDowngrades.issuingLegalPerson',
          'legalPerson',
        )
        .leftJoinAndSelect(
          'requestsForTechnicalDowngrades.equipment',
          'equipment',
        )
        .leftJoinAndSelect('equipment.province', 'province')
        .leftJoinAndSelect('requestsForTechnicalDowngrades.state', 'state')
        .where('legalPerson.id IN (:...ids)', { ids: branchIds })
        .andWhere('requestsForTechnicalDowngrades.isApproved = :approved', {
          approved: true,
        });
    } else {
      // Traslados aprobados
      query = this.connection
        .getRepository(RequestsForTransfersDowngrades)
        .createQueryBuilder('requestsForTransferDowngrades')
        .leftJoinAndSelect(
          'requestsForTransferDowngrades.issuingLegalPerson',
          'legalPerson',
        )
        .leftJoinAndSelect(
          'requestsForTransferDowngrades.equipment',
          'equipment',
        )
        .leftJoinAndSelect('equipment.province', 'province')
        .leftJoinAndSelect('requestsForTransferDowngrades.state', 'state')
        .where('legalPerson.id IN (:...ids)', { ids: branchIds })
        .andWhere('requestsForTransferDowngrades.isApproved = :approved', {
          approved: true,
        });
    }

    const result = await query.getMany();
    console.log('Total de registros de la query original: ', result.length);

    const total = await query.getCount();
    const paginatedData = await query
      .skip(pagination.skip)
      .take(pagination.take)
      .getMany();

    const paginationResult: PaginateOutDTO<any> = {
      count: total,
      items: paginatedData,
    };

    return paginationResult;
  }

  async findAllTransferDischargeRequests(
    legalPersonIds: string[],
    requestType: string,
    pagination: PaginateDTO,
  ): Promise<PaginateOutDTO<any>> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;

    let query: SelectQueryBuilder<any>;
    if (requestType === 'bajas') {
      // Bajas atrasadas
      query = this.connection
        .getRepository(RequestsForTechnicalDowngrades)
        .createQueryBuilder('requestsForTechnicalDowngrades')
        .leftJoinAndSelect(
          'requestsForTechnicalDowngrades.issuingLegalPerson',
          'legalPerson',
        )
        .leftJoinAndSelect(
          'requestsForTechnicalDowngrades.equipment',
          'equipment',
        )
        .leftJoinAndSelect('equipment.technicalState', 'technicalState');
    } else {
      // Traslados atrasados
      query = this.connection
        .getRepository(RequestsForTransfersDowngrades)
        .createQueryBuilder('requestsForTransferDowngrades')
        .leftJoinAndSelect(
          'requestsForTransferDowngrades.issuingLegalPerson',
          'legalPerson',
        )
        .leftJoinAndSelect(
          'requestsForTransferDowngrades.equipment',
          'equipment',
        )
        .leftJoinAndSelect('equipment.technicalState', 'technicalState');
    }

    if (legalPersonIds && legalPersonIds.length > 0) {
      query.where('legalPerson.id IN (:...ids)', { ids: legalPersonIds });
    }

    const total = await query.getCount();
    const paginatedData = await query
      .skip(pagination.skip)
      .take(pagination.take)
      .getMany();

    const paginationResult: PaginateOutDTO<any> = {
      count: total,
      items: paginatedData,
    };
    return paginationResult;

    // return await Pagination.paginate(
    //   skip,
    //   take,
    //   searchFields,
    //   sortField,
    //   query,
    //   orSearchFields,
    //   select,
    //   reports,
    // );
  }

  async findLegalPersonOrganismParent(
    legalPersonId: string,
  ): Promise<LegalPerson> {
    const legalPersonData = await this.findLegalPersonForSync(legalPersonId);
    let parent = legalPersonData.structure?.parent?.legalPersonId
      ? await this.findLegalPersonForSync(
          legalPersonData.structure.parent.legalPersonId,
        )
      : null;

    // Verifica si el padre inicial es el esperado y si existe
    if (parent && parent.id === 'd8f05d50-f31d-401e-abc4-b8c4e572845e') {
      return parent;
    } else {
      // Mantenemos un registro de las IDs visitadas para evitar bucles infinitos
      const visitedIds = new Set<string>();
      visitedIds.add(legalPersonId);

      while (
        parent &&
        parent.structure.parent.legalPersonId !==
          'd8f05d50-f31d-401e-abc4-b8c4e572845e'
      ) {
        if (visitedIds.has(parent.structure.parent.legalPersonId)) {
          console.error(
            'Detected a potential loop in the hierarchy',
            parent.structure.parent.legalPersonId,
          );
          break;
        }
        visitedIds.add(parent.structure.parent.legalPersonId);

        parent = await this.findLegalPersonForSync(
          parent.structure.parent.legalPersonId,
        );
      }

      return parent;
    }
  }

  async checkDirectChildNacionById(id: string): Promise<boolean> {
    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(id);
    const parent: LegalPerson = legalPersonData.structure?.parent?.legalPersonId
      ? await this.findLegalPersonForSync(
          legalPersonData.structure.parent.legalPersonId,
        )
      : null;
    if (parent) {
      if (parent.id === 'd8f05d50-f31d-401e-abc4-b8c4e572845e') {
        return true;
      } else if (parent.id === '3427afd4-b290-4601-b765-0832458673f3') {
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  }

  async getLegalPersonsWithEquipmentCount(
    ids?: string[],
    includeChilds?: boolean,
  ): Promise<LegalPersonEquipmentCountModel[]> {
    let legalPersonIds: string[];
    if (ids && ids.length > 0 && includeChilds) {
      const legalPersons: LegalPerson[] =
        await this.findLegalPersonFullChildrens(ids);
      legalPersonIds = legalPersons.map((lp: LegalPerson) => lp.id);
    } else {
      legalPersonIds = ids;
    }

    let query = this.legalPersonRepository
      .createQueryBuilder('legalPerson')
      .leftJoinAndSelect('legalPerson.equipments', 'equipment');
    if (legalPersonIds && legalPersonIds.length > 0) {
      query = query.where('legalPerson.id IN (:...legalPersonIds)', {
        legalPersonIds,
      });
    }
    const legalPersons: LegalPerson[] = await query.getMany();

    const results: LegalPersonEquipmentCountModel[] = await Promise.all(
      legalPersons.map(
        async (
          legalPerson: LegalPerson,
        ): Promise<LegalPersonEquipmentCountModel> => {
          if (!legalPerson || !legalPerson.id) {
            console.error(
              'legalPerson or legalPerson.id es null: ',
              legalPerson,
            );
            return null; // Salta este legalPerson si id es null
          }

          try {
            const legalPersonWithCount: LegalPersonEquipmentCountModel =
              new LegalPersonEquipmentCountModel();
            Object.assign(legalPersonWithCount, legalPerson);
            legalPersonWithCount.equipmentCount = legalPerson.equipments.length;

            // Verificar si legalPerson.structure y legalPerson.structure.parent existen
            let parent: LegalPerson;
            if (legalPerson.structure && legalPerson.structure.parent) {
              parent = await this.findLegalPersonForSync(
                legalPerson.structure.parent.legalPersonId,
              );
              if (parent.id === 'd8f05d50-f31d-401e-abc4-b8c4e572845e') {
                // El padre de la entidad NACION es ella misma.
                legalPersonWithCount.parentName = parent.name;
              } else {
                parent = await this.findLegalPersonOrganismParent(
                  legalPerson.id,
                );
                legalPersonWithCount.parentName = parent?.name ?? 'Sin padre';
              }
            } else {
              parent = await this.findLegalPersonOrganismParent(legalPerson.id);
              legalPersonWithCount.parentName = parent?.name ?? 'Sin padre';
            }

            console.log('Legal persons con equipos: ', legalPersonWithCount);
            return legalPersonWithCount;
          } catch (error) {
            console.error(
              'Error al procesar legal person:',
              legalPerson,
              error,
            );
            return null; // Devuelve null si hay un error
          }
        },
      ),
    );

    // Filtra cualquier resultado null y que no tenga equipos antes de devolver
    return results.filter(
      (result: LegalPersonEquipmentCountModel): boolean =>
        result !== null && result.equipmentCount > 0,
    );
  }

  async findLegalPersonInmediateChilds(
    legalPersonId: string,
  ): Promise<LegalPerson[]> {
    const legalPersonBranch: LegalPerson[] = [];
    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
      legalPersonId,
    );

    const legalPersonChildrens: Structure[] =
      await this.structureRepository.find({
        where: {
          parentId: legalPersonData.structure.id,
        },
      });

    for (let i = 0; i < legalPersonChildrens.length; i++) {
      const legalPersonChild: LegalPerson = await this.findLegalPersonForSync(
        legalPersonChildrens[i].legalPersonId,
      );
      legalPersonBranch.push(legalPersonChild);
    }

    return legalPersonBranch;
  }

  async findLegalPersonInmediateChildrenWithEquipments(legalPersonId: string) {
    const legalPersonBranch: LegalPerson[] = [];
    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
      legalPersonId,
    );

    const legalPersonChildrens: Structure[] =
      await this.structureRepository.find({
        where: {
          parentId: legalPersonData.structure.id,
        },
      });

    for (let i = 0; i < legalPersonChildrens.length; i++) {
      const legalPersonChild: LegalPerson = await this.findLegalPersonForSync(
        legalPersonChildrens[i].legalPersonId,
      );
      if (legalPersonChild.equipments.length > 0) {
        legalPersonBranch.push(legalPersonChild);
      }
    }

    return legalPersonBranch;
  }

  async findLegalPersonFullChildrenWithEquipments(legalPerson: string) {
    const legalPersonBranch: LegalPerson[] = [];

    // Función recursiva para obtener hijos y sus descendientes.
    const getChildrens = async (parentId: string): Promise<void> => {
      const childrens: LegalPerson[] =
        await this.findLegalPersonInmediateChilds(parentId);

      if (childrens && childrens.length > 0) {
        for (const child of childrens) {
          legalPersonBranch.push(child);
          await getChildrens(child.id); // Llama recursivamente para obtener los descendientes.
        }
      }
    };

    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
      legalPerson,
    );

    legalPersonBranch.push(legalPersonData);
    await getChildrens(legalPerson);

    return legalPersonBranch;
  }

  async findLegalPersonFullChildrens(
    legalPersonIds: string[],
  ): Promise<LegalPerson[]> {
    const legalPersonBranch: LegalPerson[] = [];

    // Función recursiva para obtener hijos y sus descendientes.
    const getChildrens = async (parentId: string): Promise<void> => {
      const childrens: LegalPerson[] =
        await this.findLegalPersonInmediateChilds(parentId);

      if (childrens && childrens.length > 0) {
        for (const child of childrens) {
          legalPersonBranch.push(child);
          await getChildrens(child.id); // Llama recursivamente para obtener los descendientes.
        }
      }
    };

    // Procesa cada ID en el arreglo de IDs.
    for (const id of legalPersonIds) {
      const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
        id,
      );
      console.log('Estructura raíz: ', legalPersonData.name);
      legalPersonBranch.push(legalPersonData);
      await getChildrens(id);
    }

    return legalPersonBranch;
  }

  async findLegalPersonForSync(legalPersonId: string): Promise<LegalPerson> {
    return await this.findOne({ id: legalPersonId }, [
      'equipments',
      'structure',
      'structure.parent',
      'structure.parent.legalPerson',
      'structure.parent.legalPerson.legalPersonType',
      'structure.organization',
      'structure.organization.legalPerson',
      'structure.organization.legalPerson.legalPersonType',
      'structure.attendedBy',
      'structure.attendedBy.legalPerson',
      'structure.attendedBy.legalPerson.legalPersonType',
      'legalPersonType',
      'municipality',
    ]);
  }

  async findAllPersonForLicense(
    legalPersonLicenseData: LegalPersonForLicensesArgs,
  ): Promise<LegalPersonLicenseDto[]> {
    const { legalPersonIds, legalPersonStructure } = legalPersonLicenseData;
    const legalPersonStructureDetails: LegalPersonLicenseDto[] = [];
    const { items: legalPersons } = await this.findAll({
      searchFields: [
        {
          field: 'id',
          operation: AllowedOperation.IN,
          values: [legalPersonIds.toString()],
        },
      ],
      reports: true,
    });
    for (const legalPerson of legalPersons) {
      legalPersonStructureDetails.push({
        legalPersonDetails: legalPerson,
        structure: legalPersonStructure
          ? await this.findLegalPersonBranch(legalPerson.id)
          : [],
      });
    }
    return legalPersonStructureDetails;
  }

  //Get many legal people names by ids
  async findManyLegalPeopleNamesByIds(ids: string[]): Promise<string> {
    return await this.connection.transaction(async (transactionManager) => {
      const legalPeople = await transactionManager
        .getRepository(LegalPerson)
        .findByIds(ids);
      return legalPeople.map((legalPerson) => legalPerson.name).join(', ');
    });
  }

  //Recorre hacia arriba y retorna el primer hijo directo de Nacion encontrado
  async findDirectChildNacionFromBranch(id: string): Promise<LegalPerson> {
    let legalPersonData = await this.findLegalPersonForSync(id);

    while (legalPersonData.structure?.parent?.legalPersonId) {
      const isDirectChild = await this.checkDirectChildNacionById(
        legalPersonData.id,
      );
      if (isDirectChild) {
        return legalPersonData;
      }

      // Sube a su padre
      legalPersonData = await this.findLegalPersonForSync(
        legalPersonData.structure.parent.legalPersonId,
      );
    }

    // Si es raíz sin padre, y es directamente de Nación, lo retorna
    if (await this.checkDirectChildNacionById(legalPersonData.id)) {
      return legalPersonData;
    }

    throw new Error('No se encontró un hijo directo de Nación en la rama.');
  }
}
