import { BadRequestException, HttpException, HttpStatus } from '@nestjs/common';
import { ErrorMessages } from '../../config/util/messages/error.messages';

export class ElementNoInDb extends BadRequestException {
  constructor(mensaje?: string) {
    super(mensaje);
  }
}
