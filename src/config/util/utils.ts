import axios, { AxiosRequestHeaders, AxiosError, AxiosHeaders } from 'axios';
import { GraphQLClient } from 'graphql-request';
import { EquipmentOperation } from './enums';

export const MAX_ELEMENTS_FOR_REPORTS = 999999;

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export function parseDTO(filter: string[]) {
  const where = {};
  Object.keys(filter).forEach((key) => {
    where[key] = filter[key];
  });
  return where;
}

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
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
      // eslint-disable-next-line unused-imports/no-unused-vars
      const response = error.response;
      return false;
    });
}

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export async function syncEquipment(data: any, operation: EquipmentOperation) {
  const aiBalanDir = process.env.AIBALAN_API_DIR;
  const aiBalanToken = process.env.AIBALAN_API_TOKEN;

  let aiBalanApiDir: string;
  switch (operation) {
    case EquipmentOperation.New:
      aiBalanApiDir = `${aiBalanDir}/api/aiquip/equipos/new`;
      break;
    case EquipmentOperation.Move:
      aiBalanApiDir = `${aiBalanDir}/api/aiquip/equipos/move`;
      break;
    case EquipmentOperation.Delete:
      aiBalanApiDir = `${aiBalanDir}/api/aiquip/equipos/delete`;
      break;
  }

  const headers = new AxiosHeaders();
  headers.set('Accept', 'application/json');
  headers.set('apikey', aiBalanToken);

  const aiBalanPromise = requestApiRest(aiBalanApiDir, data, headers);

  const [aiBalanResponse] = await Promise.all([aiBalanPromise]);
  return aiBalanPromise;
}
