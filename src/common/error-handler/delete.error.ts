import { BadRequestException } from '@nestjs/common';

export class CantDeleteAllElements extends BadRequestException {
  constructor(mensaje?: string) {
    super(mensaje);
  }
}
