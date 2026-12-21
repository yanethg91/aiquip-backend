import { Injectable } from '@nestjs/common';
import { CreateMunicipalityInput } from './dto/create-municipality.input';
import { UpdateMunicipalityInput } from './dto/update-municipality.input';

@Injectable()
export class MunicipalityService {
  create(createMunicipalityInput: CreateMunicipalityInput) {
    return 'This action adds a new municipality';
  }

  findAll() {
    return `This action returns all municipality`;
  }

  findOne(id: string) {
    return `This action returns a #${id} municipality`;
  }

  update(id: string, updateMunicipalityInput: UpdateMunicipalityInput) {
    return `This action updates a #${id} municipality`;
  }

  remove(id: string) {
    return `This action removes a #${id} municipality`;
  }
}
