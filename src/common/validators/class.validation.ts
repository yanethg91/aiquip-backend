import { WhereConstructorDto } from '../DTO/where.dto';
import { Repository } from 'typeorm';
import { HttpException, HttpStatus } from '@nestjs/common';
import { CantDeleteAllElements } from '../error-handler/delete.error';
import { ErrorMessages } from '../../config/util/messages/error.messages';
import { constructWhere } from '@ai-package/nest-common';

export class CrudValidation {
  public static async findOneAndError<T>(
    dataSource: Repository<T>,
    where: WhereConstructorDto[],
  ): Promise<void> {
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
    if (array.length === 0) {
      throw new HttpException(
        ErrorMessages.empty.title,
        HttpStatus.INTERNAL_SERVER_ERROR,
        {
          description: ErrorMessages.empty.description,
        },
      );
    }
  }

  public static errorCantElementDeleteEmpty<T>(array: T[]): void {
    if (array.length === 0) {
      throw new CantDeleteAllElements(
        `No se encontro ningun elemento para borrar`,
      );
    }
  }

  public static errorCantDeleteAllElements<T, Y>(
    originalLength: Array<T>,
    deletesLength: Array<Y>,
  ): void {
    if (originalLength.length > deletesLength.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos.`,
      );
    }
  }
}
