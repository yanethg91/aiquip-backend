import { Injectable } from '@nestjs/common';
import { CreateCurrentSituationTempInput } from './dto/create-current-situation-temp.input';
import { UpdateCurrentSituationTempInput } from './dto/update-current-situation-temp.input';

@Injectable()
export class CurrentSituationTempService {
  create(createCurrentSituationTempInput: CreateCurrentSituationTempInput) {
    return 'This action adds a new currentSituationTemp';
  }

  findAll() {
    return `This action returns all currentSituationTemp`;
  }

  findOne(id: string) {
    return `This action returns a #${id} currentSituationTemp`;
  }

  update(
    id: string,
    updateCurrentSituationTempInput: UpdateCurrentSituationTempInput,
  ) {
    return `This action updates a #${id} currentSituationTemp`;
  }

  remove(id: string) {
    return `This action removes a #${id} currentSituationTemp`;
  }
}
