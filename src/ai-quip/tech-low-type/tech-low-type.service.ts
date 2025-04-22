import { Injectable } from '@nestjs/common';
import { CreateTechLowTypeInput } from './dto/create-tech-low-type.input';
import { UpdateTechLowTypeInput } from './dto/update-tech-low-type.input';
import { InjectRepository } from '@nestjs/typeorm';
import { TechLowType } from './entities/tech-low-type.entity';
import { DeleteResult, Repository } from 'typeorm';

@Injectable()
export class TechLowTypeService {
constructor(
  @InjectRepository(TechLowType)
  private readonly techLowTypeRepository: Repository<TechLowType>,
){}

  async create(createTechLowTypeInput: CreateTechLowTypeInput) {
    return true;
  }

  async findAll() {
    return await this.techLowTypeRepository.find();
  }

  async findOne(id: string) {
    return await this.techLowTypeRepository.findOne({ where: { id: id } });
  }

  async update(updateTechLowTypeInput: UpdateTechLowTypeInput) {
    return true;
  }

  async remove(id: string) {
    const result: DeleteResult = await this.techLowTypeRepository.delete(id);
    return result.affected > 0;
  }
}
