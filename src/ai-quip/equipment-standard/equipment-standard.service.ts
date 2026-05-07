import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentStandardInput } from './dto/create-equipment-standard.input';
import { UpdateEquipmentStandardInput } from './dto/update-equipment-standard.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { EquipmentStandardPaginationDtoOut } from './dto/pagination-equipment-standard.dto';
import { DataSource, Repository } from 'typeorm';
import { Equipment } from '../equipment/entities/equipment.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';

@Injectable()
export class EquipmentStandardService extends CrudServiceBase<EquipmentStandard> {
  public equipmentRepository: Repository<Equipment>;

  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentStandard));
    this.equipmentRepository = connection.getRepository(Equipment);
  }

  create(createEquipmentStandardInput: CreateEquipmentStandardInput) {
    return 'This action adds a new equipmentStandard';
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

  findOne(id: string) {
    return `This action returns a #${id} equipmentStandard`;
  }

  update(
    id: string,
    updateEquipmentStandardInput: UpdateEquipmentStandardInput,
  ) {
    return `This action updates a #${id} equipmentStandard`;
  }

  remove(id: string) {
    return `This action removes a #${id} equipmentStandard`;
  }
}
