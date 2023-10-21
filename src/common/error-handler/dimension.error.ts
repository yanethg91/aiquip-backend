import { BadRequestException } from '@nestjs/common';

export class DimensionError extends BadRequestException {
  constructor(mensaje?: string) {
    super(mensaje);
  }
}
