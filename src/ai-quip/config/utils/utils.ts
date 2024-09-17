import { GraphQLClient } from 'graphql-request';
import { structureOperation } from './enums';

import axios, { AxiosRequestHeaders, AxiosError } from 'axios';

export const MAX_ELEMENTS_FOR_REPORTS = 999999;

export function parseDTO(filter: string[]) {
  const where = {};
  Object.keys(filter).forEach((key) => {
    where[key] = filter[key];
  });
  return where;
}

export async function requestApi(endpoint, query, headers, variables) {
  // eslint-disable-next-line no-useless-catch
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const client = new GraphQLClient(endpoint, {
      headers: headers,
      //credentials: 'include',
      mode: 'cors',
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await client.request(query, variables);
  } catch (error) {
    throw error;
  }
}

export async function requestApiRest(
  endpoint: string,
  data: unknown,
  headers: AxiosRequestHeaders,
): Promise<boolean> {
  return await axios
    .post(endpoint, data, {
      headers: headers,
    })
    .then(function (response) {
      const { status, statusText } = response;
      return status == 200 && statusText == 'OK';
    })
    .catch(function (error: AxiosError) {
      const response = error.response;
      return false;
    });
}

/*
export async function syncStructure(
  data: any,
  operation: structureOperation,
): Promise<boolean> {
  const aiBalanDir = process.env.AIBALAN_API_DIR;
  const aiBalanToken = process.env.AIBALAN_API_TOKEN;
  const aiQuipDir = process.env.AIQUIP_API_DIR;
  const aiQuipToken = process.env.AIQUIP_API_TOKEN;

  let aiBalanApiDir: string;
  let aiQuipApiDir: string;

  switch (operation) {
    case structureOperation.New:
      aiBalanApiDir = `${aiBalanDir}/api/structure/new`;
      aiQuipApiDir = `${aiQuipDir}/api/structure/new`;
      break;
    case structureOperation.Update:
      aiBalanApiDir = `${aiBalanDir}/api/structure/edit`;
      aiQuipApiDir = `${aiQuipDir}/api/structure/edit`;
      break;
    case structureOperation.Move:
      aiBalanApiDir = `${aiBalanDir}/api/structure/move`;
      aiQuipApiDir = `${aiQuipDir}/api/structure/move`;
      break;
    case structureOperation.Delete:
      aiBalanApiDir = `${aiBalanDir}/api/structure/delete`;
      aiQuipApiDir = `${aiQuipDir}/api/structure/delete`;
  }
  const aiBalanPromise = requestApiRest(aiBalanApiDir, data, {
    Accept: 'application/json',
    apikey: aiBalanToken,
  });

  const aiQuipPromise = requestApiRest(aiQuipApiDir, data, {
    Accept: 'application/json',
    apikey: aiQuipToken,
  });

  const [aiBalanResponse, aiQuipResponse] = await Promise.all([
    aiBalanPromise,
    aiQuipPromise,
  ]);

  return aiBalanResponse && aiQuipResponse;
}
*/

/**
 * Check if the data has been delete 5 years ago in order to deleted permanently.
 *
 * @param date
 */
export function canDelete(date: Date) {
  /*const DATA_LIVE_TIME: number = 1826;  // 5 years = 1826 days
  const elapsedTime = differenceDates(date, new Date());
  if (elapsedTime > DATA_LIVE_TIME) {
    return true;
  }
  return false;*/
}
