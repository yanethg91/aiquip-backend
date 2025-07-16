import { PaginateDTO, Pagination } from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource, FindManyOptions, Repository } from 'typeorm';
import { errorNotFoundElement } from '../config/errors/not-found-error';
import { parseDTO } from '../config/utils/algorithms';
import { CreateStructureInput } from './dto/create-structure.input';
import { StructurePaginationDtoOut } from './dto/pagination-structure.dto';
import { StructureFindDto } from './dto/structure-find.dto';
import { StructureDto } from './dto/structure.dto';
import { Structure } from './entities/structure.entity';

@Injectable()
export class StructureService {
  private readonly _structureRepository: Repository<Structure>;

  constructor(
    @Inject(DATA_CONNECTION)
    private connection: DataSource,
  ) {
    this._structureRepository = this.connection.getRepository(Structure);
  }

  create(createStructureInput: CreateStructureInput) {
    return 'This action adds a new structure';
  }

  async findAll(pagination: PaginateDTO): Promise<StructurePaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = this._structureRepository
      .createQueryBuilder('structure')
      .select('structure');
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
   * Find all structure records active and deleted.
   *
   * @param pagination filters
   */
  async findAllWithDeleted(
    pagination: PaginateDTO,
  ): Promise<StructurePaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = this._structureRepository
      .createQueryBuilder('structure')
      .select('structure')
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
   * Find one structures amount the active and deleted records on database.
   *
   * @param pagination filters
   */
  async findOneWithDeleted(pagination: PaginateDTO): Promise<StructureDto> {
    const { items, count } = await this.findAllWithDeleted(pagination);
    const structure = count > 0 ? items[0] : null;

    if (!structure) {
      errorNotFoundElement('structure');
    }
    return structure;
  }

  async find(filters: FindManyOptions<Structure>) {
    return await this._structureRepository.findAndCount(filters);
  }

  async findOne(
    structureFindDto: StructureFindDto,
    relationships?: string[],
  ): Promise<Structure> {
    const where = parseDTO(structureFindDto);
    const structure = await this._structureRepository.findOne({
      where,
      relations: relationships,
    });
    if (!structure) {
      try {
        errorNotFoundElement('structure');
      } catch (error) {
        console.log(error.message);
      }
    }
    return structure;
  }

  /**
   * Check if "child" is parent and child at the same time, ie. check if a cycle exist.
   * Some times a redirect cycle is allowed.
   *
   * @param child child branh
   * @param parent parent branch
   * @param redirect Specify if the graph allow single nodes redirect
   */
  async hasCycle(
    child: Structure,
    parent: Structure,
    redirect: boolean,
    type: 'parent' | 'organization' | 'attendedBy',
  ): Promise<boolean> {
    if (child && parent) {
      // check node redirect
      if (child.id === parent.id) {
        if (!redirect) {
          return true;
        }
        return false;
      }
      const visitedNodes = {};
      let currentNode = await this.nextNode(parent, type);
      while (currentNode && !visitedNodes[currentNode.id]) {
        visitedNodes[currentNode.id] = true;
        if (currentNode.id === child.id) {
          return true;
        }
        currentNode = await this.nextNode(currentNode, type);
      }
    }
    return false;
  }

  async nextNode(
    currentNode: Structure,
    type: 'parent' | 'organization' | 'attendedBy',
  ) {
    switch (type) {
      case 'parent':
        return await this.findOne({ id: currentNode?.parent?.id });
      case 'organization':
        return await this.findOne({ id: currentNode?.organization?.id });
      case 'attendedBy':
        return await this.findOne({ id: currentNode?.attendedBy?.id });
    }
  }

  //GetOrganizationIdByLegalPersonId
  async getOrganizationIdByLegalPersonId(
    legalPersonId: string,
  ): Promise<string | null> {
    const structure = await this._structureRepository.findOne({
      where: { legalPersonId },
      select: ['organizationId'], // Solo obtenemos organizationId para eficiencia
    });

    return structure?.organizationId || null;
  }
}
