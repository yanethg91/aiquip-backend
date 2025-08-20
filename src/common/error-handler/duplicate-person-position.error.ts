import { ConflictException } from '@nestjs/common';

export class DuplicatePersonPositionException extends ConflictException {
  constructor(name: string, position: string, legalPersonName: string) {
    super(
      `La persona '${name}' con el cargo '${position}' ya se encuentra en la entidad ${legalPersonName}`,
    );
  }
}
