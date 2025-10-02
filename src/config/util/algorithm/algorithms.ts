/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { GraphQLClient } from 'graphql-request';
import { Logger, InternalServerErrorException } from '@nestjs/common';
import isNumeric from 'validator/lib/isNumeric';
import { SearchFilter } from '../../security/dto/search-filter.dto';

export function parseDTO(filter: any) {
  const where = {};
  Object.keys(filter).forEach((key) => {
    if (key !== 'datasetId') {
      where[key] = filter[key];
    }
  });
  return where;
}
/**
 * Prepare the object fields for filtering.
 *
 * @param filter object fields
 * @param className
 */
export function parseFindOneQB(filter: any, className: string) {
  const where: SearchFilter[] = [];
  Object.keys(filter).forEach((key) => {
    if (key !== 'datasetId') {
      where.push({
        field: `${className}.${key}`,
        operation: '=',
        value: filter[key],
      });
    }
  });
  return where;
}

export async function requestApi(
  endpoint: string,
  query: string,
  headers,
  variables,
) {
  try {
    const client = new GraphQLClient(endpoint, {
      headers,
      mode: 'cors',
    });
    return await client.request(query, variables);
  } catch (error) {
    Logger.log(error);
    throw new InternalServerErrorException();
  }
}

export function aiParserNumber(num: any = null): number {
  if (
    isNaN(num) ||
    num == null ||
    typeof num === 'undefined' ||
    !isNumeric(String(num))
  ) {
    return 0;
  }
  return num;
}
export function getLiteralNullIfZeroOrNotValid(num: number): string {
  if (aiParserNumber(num) < 1) return 'NULL';
  return String(num);
}
export function aiReplaceAll(
  str: string,
  oldSubStr: string,
  newSubStr,
  stop = 0,
): string {
  if (stop > 3) return str;
  const newStr = str.replace(oldSubStr, newSubStr);
  if (newStr.lastIndexOf(oldSubStr) > -1) {
    return aiReplaceAll(newStr, oldSubStr, newSubStr, stop + 1);
  }
  return newStr;
}
export function aiDateFixing(date: Date | null): Date | null {
  if (!isNullOrEmptyOrUndefined(date)) {
    /** Forcing date when it come from source with time zone */
    date.setFullYear(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
    );
    date.setHours(0, 0, 0, 0);
  }
  return date;
}

export function isNullOrEmptyOrUndefined(value: any) {
  return value === null || String(value).length == 0 || value === undefined;
}
