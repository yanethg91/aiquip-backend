import {
  AllowedOperation,
  CrudServiceBase,
  PaginateDTO,
  PaginateOutDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import {
  DataSource,
  FindManyOptions,
  getRepository,
  Repository,
} from 'typeorm';
import { errorNotFoundElement } from '../config/errors/not-found-error';
import { parseDTO } from '../config/utils/algorithms';
import { Structure } from '../structure/entities/structure.entity';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { LegalPersonFindDto } from './dto/legal-person-find.dto';
import { LegalPersonForLicensesArgs } from './dto/legal-person-for-licenses.args';
import { LegalPersonLicenseDto } from './dto/legal-person-license.dto';
import { LegalPerson } from './entities/legal-person.entity';

@Injectable()
export class LegalPersonService extends CrudServiceBase<LegalPerson> {
  private readonly _legalPersonRepository: Repository<LegalPerson>;
  constructor(
    @Inject(DATA_CONNECTION)
    private connection: DataSource,
    @InjectRepository(LegalPerson)
    @InjectRepository(Structure)
    private readonly structureRepository: Repository<Structure>,
  ) {
    super(connection.getRepository(LegalPerson));
    this._legalPersonRepository = this.connection.getRepository(LegalPerson);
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
    const query = this._legalPersonRepository
      .createQueryBuilder('legalPerson')
      .select('legalPerson');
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
    return await this._legalPersonRepository.findAndCount(filters);
  }

  async findOne(
    legalPersonFindDto: LegalPersonFindDto,
    relationships?: string[],
  ): Promise<LegalPerson> {
    const where = parseDTO(legalPersonFindDto);
    const legalPerson = await this._legalPersonRepository.findOne({
      where,
      relations: relationships,
    });
    if (!legalPerson) {
      errorNotFoundElement('legalPerson');
    }
    return legalPerson;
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

  async findAmountEquipmentsByLegalPerson(
    legalPersonId: string,
  ): Promise<number> {
    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
      legalPersonId,
    );
    return legalPersonData.equipments.length;
  }

  async findAmountEquipmentsByLegalPersons(ids: string[]): Promise<number> {
    let amount = 0;
    for (let i = 0; i < ids.length; i++) {
      const legalPersonData = await this.findLegalPersonForSync(ids[i]);
      amount += legalPersonData.equipments.length;
    }
    return amount;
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

  async findLegalPersonFullChildrens(
    legalPersonId: string,
  ): Promise<LegalPerson[]> {
    let legalPersonBranch: LegalPerson[] = [];
    const legalPersonData: LegalPerson = await this.findLegalPersonForSync(
      legalPersonId,
    );
    console.log('Estructura padre: ', legalPersonData.name);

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
      legalPersonBranch = legalPersonBranch.concat(
        await this.findLegalPersonInmediateChilds(legalPersonChild.id),
      );
    }

    if (!legalPersonChildrens) {
      legalPersonBranch.push(legalPersonData);
    }
    return legalPersonBranch;
  }

  async findLegalPersonForSync(legalPersonId: string): Promise<LegalPerson> {
    return await this.findOne({ id: legalPersonId }, [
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
}
