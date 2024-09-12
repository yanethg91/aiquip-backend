import { registerEnumType } from '@nestjs/graphql';

export enum structureOperation {
  New = 'New',
  Update = 'Update',
  Move = 'Move',
  Delete = 'Delete',
}
