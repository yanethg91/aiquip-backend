import { Injectable } from '@nestjs/common';
import { CreateTechLowTypeInput } from './dto/create-tech-low-type.input';
import { UpdateTechLowTypeInput } from './dto/update-tech-low-type.input';
import { InjectRepository } from '@nestjs/typeorm';
import { TechLowType } from './entities/tech-low-type.entity';
import {DeleteResult, Repository, DataSource} from 'typeorm';
import { PaginateDTO, Pagination } from '@ai-package/nest-common';

@Injectable()
export class TechLowTypeService {
  constructor(
    @InjectRepository(TechLowType)
    private readonly techLowTypeRepository: Repository<TechLowType>,
  ) {}

  create(createTechLowTypeInput: CreateTechLowTypeInput) {
    return true;
  }

  async findAll() {
    return await this.techLowTypeRepository.find();
  }

  async findAllPagination(paginate: PaginateDTO) {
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
      this.techLowTypeRepository.createQueryBuilder('techLowType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string) {
    return await this.techLowTypeRepository.findOne({ where: { id: id } });
  }

  async findOneByName(name: string) {
    return await this.techLowTypeRepository.findOne({ where: { name: name } });
  }

  async findOneByTypeId(typeId: number) {
    return await this.techLowTypeRepository.findOne({
      where: { typeId: typeId },
    });
  }

  update(updateTechLowTypeInput: UpdateTechLowTypeInput) {
    return true;
  }

  async remove(id: string) {
    const result: DeleteResult = await this.techLowTypeRepository.delete(id);
    return result.affected > 0;
  }
}
