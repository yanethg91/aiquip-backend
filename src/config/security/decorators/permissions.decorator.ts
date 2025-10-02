import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS = (...permissions: string[]) =>
  SetMetadata('permissions', permissions);
