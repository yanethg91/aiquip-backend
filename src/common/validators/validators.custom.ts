import { DataSource, EntityManager, EntityTarget, Repository } from 'typeorm';
import { WhereConstructorDto } from '../DTO/where.dto';
import { constructWhere } from '../../config/util/algorithm/where';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorMessages } from '../../config/util/messages/error.messages';
import {} from '@nestjs/common/pipes';

export class ValidatorsCustom {
  public static async findOneAndError<T>(
    dataSource: Repository<T>,
    where: WhereConstructorDto[],
  ) {
    const whereBuild = constructWhere<T>(where);
    if (
      await dataSource.findOne({
        where: whereBuild.where,
      })
    ) {
      throw new HttpException(
        ErrorMessages.fieldExist().title,
        ErrorMessages.fieldExist().code,
        {
          description: ErrorMessages.fieldExist('update').description,
        },
      );
    }
  }

  public static emptyArray<T>(array: T[]): void {
    if (array.length == 0) {
      throw new HttpException(
        ErrorMessages.empty.title,
        HttpStatus.INTERNAL_SERVER_ERROR,
        {
          description: ErrorMessages.empty.description,
        },
      );
    }
  }
}
