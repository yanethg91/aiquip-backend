import { BadRequestException } from '@nestjs/common';

export class ElementNoInDb extends BadRequestException {
  constructor(mensaje?: string) {
    super(mensaje);
  }
}
