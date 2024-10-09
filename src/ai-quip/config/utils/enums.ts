import { registerEnumType } from '@nestjs/graphql';

// eslint-disable-next-line @typescript-eslint/naming-convention
export enum structureOperation {
  NEW = 'NEW',
  UPDATE = 'UPDATE',
  MOVE = 'MOVE',
  DELETE = 'DELETE',
}
