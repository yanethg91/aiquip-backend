import { IMessage } from '../../../common/interfaces/message.interface';
import { HttpStatus } from '@nestjs/common';

export class ErrorMessages {
  public static empty: IMessage = {
    title: 'Elemento vacío',
    description: 'El elemento está vacío',
    code: HttpStatus.BAD_REQUEST,
  };

  public static unkown: IMessage = {
    title: 'Error desconocido',
    description: 'El error no ha sido capturado correctamente',
    code: HttpStatus.INTERNAL_SERVER_ERROR,
  };

  public static fieldExist(action = ''): IMessage {
    return {
      title: 'Elemento existe',
      description: `El elemento que intenta ${action} ya existe`,
      code: HttpStatus.CONFLICT,
    };
  }

  public static elementNotExist(action = ''): IMessage {
    return {
      title: 'Elemento no existe',
      description: `El elemento que intenta ${action}, no existe`,
      code: HttpStatus.NOT_FOUND,
    };
  }
}
