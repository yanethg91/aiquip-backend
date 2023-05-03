import { registerEnumType } from '@nestjs/graphql';

export enum AllowedOperation {
  contains = 'contains',
  notcontains = 'notcontains',
  startswith = 'startswith',
  endswith = 'endswith',
  equalsignorecase = 'equalsignorecase',
  equals = '=',
  distint = '<>',
  moreThan = '>',
  moreThanOrEqual = '>=',
  lessThan = '<',
  lessThanOrEqual = '<=',
  in = 'in',
  notin = 'notin',
  is = 'IS',
}
registerEnumType(AllowedOperation, {
  name: 'AllowedOperation',
});
