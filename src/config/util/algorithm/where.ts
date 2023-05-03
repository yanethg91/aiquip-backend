import { WhereConstructorDto } from '../../../common/DTO/where.dto';
import { FindManyOptions } from 'typeorm';

export function constructWhere<T>(
  whereC: WhereConstructorDto[],
): FindManyOptions<T> {
  const whereObject = {};
  for (const iterator of whereC) {
    whereObject[iterator['field']] = iterator['condition'];
  }
  return { where: whereObject };
}
