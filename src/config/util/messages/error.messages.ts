import { IMessage } from '../../../common/interfaces/message.interface';
import { HttpStatus } from '@nestjs/common';

export class ErrorMessages {
  public static documentDerogated = 'Uno o más documentos ya fueron derogados';

  public static documentNotFound =
    'Uno o más documentos a derogar no se han encontrado';

  public static empty: IMessage = {
    title: 'Elemento vacío',
    description: 'El elemento está vacío',
    code: HttpStatus.BAD_REQUEST,
  };

  public static minioError: IMessage = {
    title: 'Error al subir archivo',
    description: 'Problema para subir archivo a minio',
    code: HttpStatus.SERVICE_UNAVAILABLE,
  };

  public static mediaTypeError: IMessage = {
    title: 'Error de tipo de archivo',
    description: 'El archivo subido debe ser de tipo doc o pdf',
    code: HttpStatus.UNSUPPORTED_MEDIA_TYPE,
  };

  public static unkown: IMessage = {
    title: 'Error desconocido',
    description: 'El error no ha sido capturado correctamente',
    code: HttpStatus.INTERNAL_SERVER_ERROR,
  };

  public static fieldExist(action = '', value = '', table = ''): IMessage {
    return {
      title: 'Elemento existe',
      description: `El elemento (${value}) que intenta ${action} ya existe en la tabla ${table}`,
      code: HttpStatus.CONFLICT,
    };
  }

  public static fieldDuplicated(value = '', table = '', field = ''): IMessage {
    return {
      title: 'Elemento duplicado',
      description: `Ya existe un elemento en la tabla ${table} con el valor ${value} en el campo ${field}`,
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
